import { EMPLOYEE_STATUSES, type AuthenticatedUser } from '@peoplecore/shared';
import type { Prisma } from '@prisma/client';
import { ImportsService } from './imports.service';

const principal: AuthenticatedUser = {
  id: '11111111-1111-4111-8111-111111111111',
  tenantId: '22222222-2222-4222-8222-222222222222',
  email: 'admin@example.com',
  firstName: 'Admin',
  lastName: 'User',
  roles: [],
  permissions: [],
  scopes: [],
  employeeId: null,
};

type JobRecord = {
  id: string;
  tenantId: string;
  type: 'employees';
  mode: 'create_only' | 'upsert_by_employee_number';
  status: 'pending' | 'running' | 'completed' | 'failed';
  idempotencyKey: string;
  sourceObjectKey: string;
  totalRows: number;
  successRows: number;
  errorRows: number;
  errors: Prisma.JsonValue;
  createdByUserId: string;
  startedAt: Date | null;
  completedAt: Date | null;
  createdAt: Date;
};

function buildJob(overrides: Partial<JobRecord> = {}): JobRecord {
  return {
    id: '33333333-3333-4333-8333-333333333333',
    tenantId: principal.tenantId,
    type: 'employees',
    mode: 'create_only',
    status: 'pending',
    idempotencyKey: 'csv-test',
    sourceObjectKey: 'imports/csv-test.csv',
    totalRows: 0,
    successRows: 0,
    errorRows: 0,
    errors: [],
    createdByUserId: principal.id,
    startedAt: null,
    completedAt: null,
    createdAt: new Date('2026-01-01T00:00:00Z'),
    ...overrides,
  };
}

function buildCsv(rows: Array<Record<string, string>>): string {
  const header = 'employeeNumber,firstName,lastName,workEmail,departmentName,status';
  const lines = rows.map((row) =>
    [
      row.employeeNumber ?? '',
      row.firstName ?? '',
      row.lastName ?? '',
      row.workEmail ?? '',
      row.departmentName ?? '',
      row.status ?? 'active',
    ].join(','),
  );
  return [header, ...lines].join('\n');
}

interface HarnessOptions {
  mode?: 'create_only' | 'upsert_by_employee_number';
  departmentNames?: string[];
  existingNumbers?: string[];
  transactionFailureAt?: number;
}

function buildHarness(options: HarnessOptions = {}) {
  const job = buildJob({ mode: options.mode ?? 'create_only' });
  const departments = (options.departmentNames ?? ['Engineering']).map((name, index) => ({
    id: `44444444-4444-4444-8444-${String(index).padStart(12, '0')}`,
    name,
    tenantId: principal.tenantId,
  }));
  const existingEmployees = (options.existingNumbers ?? []).map((employeeNumber, index) => ({
    id: `55555555-5555-4555-8555-${String(index).padStart(12, '0')}`,
    tenantId: principal.tenantId,
    employeeNumber,
    workEmail: null as string | null,
    departmentId: null as string | null,
    status: 'active',
    version: 1,
  }));

  const state = {
    job,
    createdEmployees: [] as Array<Record<string, unknown>>,
    updatedEmployees: [] as Array<Record<string, unknown>>,
    auditEvents: [] as Array<Record<string, unknown>>,
    outboxEvents: [] as Array<Record<string, unknown>>,
    transactionCalls: [] as Array<Record<string, unknown>>,
    invalidTxUses: 0,
    operationCount: 0,
  };

  const genericUpdate = jest.fn(async ({ data }: { data: Record<string, unknown> }) => {
    Object.assign(state.job, data);
    return state.job;
  });

  const withTx = async <T>(callback: (tx: unknown) => Promise<T>, optionsArg?: unknown): Promise<T> => {
    state.transactionCalls.push({ options: optionsArg });
    let active = true;
    const handle = async (
      delegate: string,
      method: string,
      args: { data?: unknown; where?: { id?: string } } = {},
    ) => {
      if (!active) state.invalidTxUses += 1;
      state.operationCount += 1;
      if (
        options.transactionFailureAt !== undefined &&
        state.operationCount === options.transactionFailureAt
      ) {
        throw new Error('simulated database failure');
      }
      if (delegate === 'employee' && method === 'createMany' && Array.isArray(args.data)) {
        for (const data of args.data as Array<Record<string, unknown>>) {
          state.createdEmployees.push({ id: data.id ?? `employee-${state.createdEmployees.length + 1}`, ...data });
        }
        return { count: (args.data as unknown[]).length };
      }
      if (delegate === 'employee' && method === 'update' && args.where?.id) {
        const updated = {
          ...existingEmployees.find((employee) => employee.id === args.where?.id),
          ...(args.data as Record<string, unknown>),
        };
        state.updatedEmployees.push(updated);
        return updated;
      }
      if (delegate === 'auditEvent' && args.data) {
        const records = Array.isArray(args.data)
          ? (args.data as Array<Record<string, unknown>>)
          : [args.data as Record<string, unknown>];
        state.auditEvents.push(...records);
        return { count: records.length };
      }
      if (delegate === 'domainEventOutbox' && args.data) {
        const records = Array.isArray(args.data)
          ? (args.data as Array<Record<string, unknown>>)
          : [args.data as Record<string, unknown>];
        state.outboxEvents.push(...records);
        return { count: records.length };
      }
      if (delegate === 'importJob' && method === 'update') {
        return genericUpdate(args as { data: Record<string, unknown> });
      }
      return null;
    };
    const delegate = (name: string) =>
      new Proxy(
        {},
        {
          get: (_target, method: string) => async (args: { data?: unknown; where?: { id?: string } } = {}) =>
            handle(name, method, args),
        },
      );
    const tx = new Proxy(
      {},
      {
        get: (_target, property: string) => {
          if (property === '$executeRaw') {
            return async () => {
              if (!active) state.invalidTxUses += 1;
              return 1;
            };
          }
          if (['employee', 'auditEvent', 'domainEventOutbox', 'importJob'].includes(property)) {
            return delegate(property);
          }
          return async () => null;
        },
      },
    );
    try {
      return await callback(tx);
    } finally {
      active = false;
    }
  };

  const prisma = {
    importJob: {
      findUnique: jest.fn(async () => job),
      findFirst: jest.fn(async () => job),
      update: genericUpdate,
    },
    department: {
      findMany: jest.fn(async () => departments),
    },
    employee: {
      findMany: jest.fn(async () => existingEmployees),
    },
    $transaction: jest.fn(withTx),
  } as unknown as never;

  const storage = {
    objectExists: jest.fn(async () => true),
    readObject: jest.fn(async () => Buffer.from('')),
  };
  const outbox = {
    publish: jest.fn(async () => undefined),
    publishMany: jest.fn(async () => undefined),
  };
  const service = new ImportsService(prisma, storage as never, outbox as never);

  return { service, state, storage, job, departments, existingEmployees };
}

describe('ImportsService transaction lifecycle', () => {
  beforeEach(() => {
    jest.restoreAllMocks();
  });

  it('imports one employee and persists it', async () => {
    const h = buildHarness();
    h.storage.readObject.mockResolvedValue(
      Buffer.from(buildCsv([{ employeeNumber: 'EMP-001', firstName: 'Ada', lastName: 'Lovelace' }])),
    );

    const result = await h.service.start(h.job.id, principal);

    expect(result.status).toBe('completed');
    expect(result.totalRows).toBe(1);
    expect(result.successRows).toBe(1);
    expect(result.errorRows).toBe(0);
    expect(h.state.createdEmployees).toHaveLength(1);
    expect(h.state.invalidTxUses).toBe(0);
  });

  it('imports ten employees with bounded transactions', async () => {
    const h = buildHarness();
    h.storage.readObject.mockResolvedValue(
      Buffer.from(
        buildCsv(
          Array.from({ length: 10 }, (_, index) => ({
            employeeNumber: `EMP-${String(index + 1).padStart(3, '0')}`,
            firstName: 'First',
            lastName: `Last${index + 1}`,
            departmentName: 'Engineering',
          })),
        ),
      ),
    );

    const result = await h.service.start(h.job.id, principal);

    expect(result.status).toBe('completed');
    expect(result.successRows).toBe(10);
    expect(h.state.createdEmployees).toHaveLength(10);
    expect(h.state.invalidTxUses).toBe(0);
  });

  it('imports 90 employees with a valid transaction and persists every employee', async () => {
    const h = buildHarness();
    h.storage.readObject.mockResolvedValue(
      Buffer.from(
        buildCsv(
          Array.from({ length: 90 }, (_, index) => ({
            employeeNumber: `EMP-${String(index + 1).padStart(3, '0')}`,
            firstName: 'Person',
            lastName: `Last${index + 1}`,
            departmentName: 'Engineering',
          })),
        ),
      ),
    );

    const result = await h.service.start(h.job.id, principal);

    expect(result.status).toBe('completed');
    expect(result.totalRows).toBe(90);
    expect(result.successRows).toBe(90);
    expect(result.errorRows).toBe(0);
    expect(h.state.createdEmployees).toHaveLength(90);
    expect(h.state.invalidTxUses).toBe(0);
    expect(h.state.transactionCalls.length).toBeGreaterThan(0);
    for (const call of h.state.transactionCalls) {
      expect(call.options).toEqual(
        expect.objectContaining({ maxWait: expect.any(Number), timeout: expect.any(Number) }),
      );
    }
  });

  it('supports a larger CSV by processing bounded chunks', async () => {
    const h = buildHarness();
    h.storage.readObject.mockResolvedValue(
      Buffer.from(
        buildCsv(
          Array.from({ length: 250 }, (_, index) => ({
            employeeNumber: `EMP-${String(index + 1).padStart(4, '0')}`,
            firstName: 'Large',
            lastName: `Last${index + 1}`,
            departmentName: 'Engineering',
          })),
        ),
      ),
    );

    const result = await h.service.start(h.job.id, principal);

    expect(result.status).toBe('completed');
    expect(result.successRows).toBe(250);
    expect(h.state.createdEmployees).toHaveLength(250);
    expect(h.state.transactionCalls.length).toBeGreaterThan(1);
    expect(h.state.invalidTxUses).toBe(0);
  });

  it('reports a missing department without writing any row', async () => {
    const h = buildHarness();
    h.storage.readObject.mockResolvedValue(
      Buffer.from(
        buildCsv([
          { employeeNumber: 'EMP-001', firstName: 'Ada', lastName: 'Lovelace' },
          { employeeNumber: 'EMP-002', firstName: 'Grace', lastName: 'Hopper', departmentName: 'Unknown' },
        ]),
      ),
    );

    const result = await h.service.start(h.job.id, principal);

    expect(result.status).toBe('failed');
    expect(result.errorRows).toBe(1);
    expect(result.errors).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ row: 3, field: 'departmentName', message: 'Unknown department Unknown' }),
      ]),
    );
    expect(h.state.createdEmployees).toHaveLength(0);
  });

  it('reports invalid employee data without writing any row', async () => {
    const h = buildHarness();
    h.storage.readObject.mockResolvedValue(
      Buffer.from(
        buildCsv([
          { employeeNumber: 'EMP-001', firstName: 'Ada', lastName: 'Lovelace' },
          { employeeNumber: 'BAD', firstName: '', lastName: '', workEmail: 'not-an-email' },
        ]),
      ),
    );

    const result = await h.service.start(h.job.id, principal);

    expect(result.status).toBe('failed');
    expect(result.errorRows).toBeGreaterThanOrEqual(1);
    expect(result.errors).toEqual(
      expect.arrayContaining([expect.objectContaining({ row: 3, field: 'firstName' })]),
    );
    expect(h.state.createdEmployees).toHaveLength(0);
  });

  it('rejects duplicate employee numbers inside the CSV', async () => {
    const h = buildHarness();
    h.storage.readObject.mockResolvedValue(
      Buffer.from(
        buildCsv([
          { employeeNumber: 'EMP-001', firstName: 'Ada', lastName: 'Lovelace' },
          { employeeNumber: 'EMP-001', firstName: 'Grace', lastName: 'Hopper' },
        ]),
      ),
    );

    const result = await h.service.start(h.job.id, principal);

    expect(result.status).toBe('failed');
    expect(result.errorRows).toBe(1);
    expect(result.errors).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ row: 3, field: 'employeeNumber', message: 'Duplicate employee number in file' }),
      ]),
    );
    expect(h.state.createdEmployees).toHaveLength(0);
  });

  it('preserves existing validation by allowing duplicate work emails inside the CSV', async () => {
    const h = buildHarness();
    h.storage.readObject.mockResolvedValue(
      Buffer.from(
        buildCsv([
          { employeeNumber: 'EMP-001', firstName: 'Ada', lastName: 'Lovelace', workEmail: 'ada@example.com' },
          { employeeNumber: 'EMP-002', firstName: 'Grace', lastName: 'Hopper', workEmail: 'ADA@example.com' },
        ]),
      ),
    );

    const result = await h.service.start(h.job.id, principal);

    expect(result.status).toBe('completed');
    expect(result.successRows).toBe(2);
    expect(result.errorRows).toBe(0);
    expect(h.state.createdEmployees).toHaveLength(2);
  });

  it('rejects an existing employee number in create_only mode', async () => {
    const h = buildHarness({ existingNumbers: ['EMP-001'] });
    h.storage.readObject.mockResolvedValue(
      Buffer.from(
        buildCsv([{ employeeNumber: 'EMP-001', firstName: 'Ada', lastName: 'Lovelace' }]),
      ),
    );

    const result = await h.service.start(h.job.id, principal);

    expect(result.status).toBe('failed');
    expect(result.errorRows).toBe(1);
    expect(result.errors).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ row: 2, field: 'employeeNumber', message: 'Employee number already exists' }),
      ]),
    );
    expect(h.state.createdEmployees).toHaveLength(0);
  });

  it('updates existing employees in upsert mode', async () => {
    const h = buildHarness({ mode: 'upsert_by_employee_number', existingNumbers: ['EMP-001'] });
    h.storage.readObject.mockResolvedValue(
      Buffer.from(
        buildCsv([{ employeeNumber: 'EMP-001', firstName: 'Ada', lastName: 'Lovelace' }]),
      ),
    );

    const result = await h.service.start(h.job.id, principal);

    expect(result.status).toBe('completed');
    expect(result.successRows).toBe(1);
    expect(h.state.updatedEmployees).toHaveLength(1);
    expect(h.state.createdEmployees).toHaveLength(0);
  });

  it('does not report success when a database failure occurs during import', async () => {
    const h = buildHarness({ transactionFailureAt: 1 });
    h.storage.readObject.mockResolvedValue(
      Buffer.from(
        buildCsv([{ employeeNumber: 'EMP-001', firstName: 'Ada', lastName: 'Lovelace' }]),
      ),
    );

    await expect(h.service.start(h.job.id, principal)).rejects.toThrow('simulated database failure');
    expect(h.state.job.status).toBe('failed');
    expect(h.state.createdEmployees).toHaveLength(0);
  });

  it('keeps repeated imports idempotent in create_only mode', async () => {
    const h = buildHarness({ existingNumbers: ['EMP-001'] });
    h.storage.readObject.mockResolvedValue(
      Buffer.from(
        buildCsv([{ employeeNumber: 'EMP-001', firstName: 'Ada', lastName: 'Lovelace' }]),
      ),
    );

    const first = await h.service.start(h.job.id, principal);
    const second = await h.service.start(h.job.id, principal);

    expect(first.status).toBe('failed');
    expect(second.status).toBe('failed');
    expect(second.successRows).toBe(0);
    expect(h.state.createdEmployees).toHaveLength(0);
    expect(h.state.updatedEmployees).toHaveLength(0);
  });

  it('returns correct success and failure counts in a mixed import', async () => {
    const h = buildHarness();
    h.storage.readObject.mockResolvedValue(
      Buffer.from(
        buildCsv([
          { employeeNumber: 'EMP-001', firstName: 'Ada', lastName: 'Lovelace' },
          { employeeNumber: 'EMP-002', firstName: 'Grace', lastName: 'Hopper', departmentName: 'Unknown' },
          { employeeNumber: 'EMP-003', firstName: 'Alan', lastName: 'Turing' },
        ]),
      ),
    );

    const result = await h.service.start(h.job.id, principal);

    expect(result.status).toBe('failed');
    expect(result.successRows).toBe(0);
    expect(result.errorRows).toBe(1);
    expect(h.state.createdEmployees).toHaveLength(0);
  });
});

describe('employee status domain', () => {
  it('includes active status', () => {
    expect(EMPLOYEE_STATUSES).toContain('active');
  });
});

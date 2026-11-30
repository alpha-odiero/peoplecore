import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import {
  EMPLOYEE_STATUSES,
  type AuthenticatedUser,
  type CollectionResponse,
  type ImportJobListItem,
} from '@peoplecore/shared';
import { Prisma } from '@prisma/client';
import { AppError } from '../../common/app-error';
import { getRequestContext } from '../../common/request-context.storage';
import { PrismaService } from '../../prisma/prisma.service';
import { OutboxService } from '../../platform/outbox/outbox.service';
import { StorageService } from '../../platform/storage/storage.service';
import {
  MAX_IMPORT_FILE_BYTES,
  MAX_IMPORT_ROWS,
  type ImportQueryDto,
  type PresignImportDto,
} from './dto/imports.dto';

type ImportJobRecord = Prisma.ImportJobGetPayload<object>;
type ImportError = { row: number; field: string; message: string };
type EmployeeStatus = (typeof EMPLOYEE_STATUSES)[number];

type ParsedEmployeeRow = {
  row: number;
  employeeNumber: string;
  firstName: string;
  lastName: string;
  workEmail: string | null;
  departmentName: string | null;
  status: EmployeeStatus;
  invalid: boolean;
  departmentIdReady?: string | null;
};

type PreparedEmployeeRow = ParsedEmployeeRow & {
  departmentId: string | null;
  employeeId: string;
  isUpdate: boolean;
};

const IMPORT_WRITE_CHUNK_SIZE = 25;
const IMPORT_TRANSACTION_OPTIONS = { maxWait: 10_000, timeout: 30_000 } as const;

export interface ImportPresignResponse {
  jobId: string;
  objectKey: string;
  uploadUrl: string;
  expiresIn: number;
}

@Injectable()
export class ImportsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly storage: StorageService,
    private readonly outbox: OutboxService,
  ) {}

  async presign(
    dto: PresignImportDto,
    principal: AuthenticatedUser,
  ): Promise<ImportPresignResponse> {
    const existing = await this.prisma.importJob.findUnique({
      where: {
        tenantId_idempotencyKey: {
          tenantId: principal.tenantId,
          idempotencyKey: dto.idempotencyKey,
        },
      },
    });
    const job =
      existing ??
      (await this.prisma.importJob.create({
        data: {
          tenantId: principal.tenantId,
          type: 'employees',
          mode: dto.mode,
          status: 'pending',
          idempotencyKey: dto.idempotencyKey,
          sourceObjectKey: this.storage.objectKey(principal.tenantId, dto.fileName),
          createdByUserId: principal.id,
        },
      }));
    return {
      jobId: job.id,
      objectKey: job.sourceObjectKey,
      uploadUrl: await this.storage.createPutUrl(job.sourceObjectKey, 300),
      expiresIn: 300,
    };
  }

  async start(id: string, principal: AuthenticatedUser): Promise<ImportJobListItem> {
    const job = await this.findRecord(id, principal);
    if (job.status === 'completed' || job.status === 'failed' || job.status === 'running') {
      return this.toListItem(job);
    }
    if (!(await this.storage.objectExists(job.sourceObjectKey))) {
      return this.failJob(job, principal, [
        { row: 0, field: 'file', message: 'CSV object not found' },
      ]);
    }

    const contents = await this.storage.readObject(job.sourceObjectKey);
    if (contents.length > MAX_IMPORT_FILE_BYTES) {
      return this.failJob(job, principal, [
        { row: 0, field: 'file', message: 'CSV exceeds the 5 MB limit' },
      ]);
    }

    await this.prisma.importJob.update({
      where: { id },
      data: { status: 'running', startedAt: new Date(), totalRows: 0, errors: [] },
    });

    const rows = parseCsv(contents.toString('utf8'));
    if (rows.length === 0) {
      return this.failJob(job, principal, [{ row: 0, field: 'file', message: 'CSV is empty' }]);
    }
    const [header, ...dataRows] = rows;
    const errors: ImportError[] = [];
    if (dataRows.length > MAX_IMPORT_ROWS) {
      errors.push({ row: 0, field: 'file', message: 'CSV exceeds the 1000 row limit' });
    }
    const required = ['employeeNumber', 'firstName', 'lastName'];
    for (const column of required) {
      if (!header.includes(column)) {
        errors.push({ row: 0, field: column, message: `Missing required column ${column}` });
      }
    }
    if (errors.length > 0) return this.failJob(job, principal, errors);

    const parsed = dataRows.map((cells, index) => this.parseRow(header, cells, index + 2, errors));
    const seenNumbers = new Set<string>();
    for (const row of parsed) {
      if (seenNumbers.has(row.employeeNumber)) {
        errors.push({
          row: row.row,
          field: 'employeeNumber',
          message: 'Duplicate employee number in file',
        });
        row.invalid = true;
        continue;
      }
      seenNumbers.add(row.employeeNumber);
    }

    const departmentNames = [
      ...new Set(
        parsed
          .filter((row) => !row.invalid && row.departmentName)
          .map((row) => normalizeName(row.departmentName!)),
      ),
    ];
    const departments = departmentNames.length
      ? await this.prisma.department.findMany({
          where: {
            tenantId: principal.tenantId,
            OR: departmentNames.map((name) => ({ name: { equals: name, mode: 'insensitive' } })),
          },
          select: { id: true, name: true },
        })
      : [];
    const departmentByIdName = new Map(
      departments.map((department) => [normalizeName(department.name), department.id]),
    );

    const employeeNumbers = [...seenNumbers];
    const existingEmployees = employeeNumbers.length
      ? await this.prisma.employee.findMany({
          where: { tenantId: principal.tenantId, employeeNumber: { in: employeeNumbers } },
          select: {
            id: true,
            tenantId: true,
            employeeNumber: true,
            workEmail: true,
            departmentId: true,
            status: true,
            version: true,
          },
        })
      : [];
    const existingByNumber = new Map(
      existingEmployees.map((employee) => [employee.employeeNumber, employee]),
    );

    const prepared: PreparedEmployeeRow[] = [];
    for (const row of parsed) {
      if (row.invalid) continue;

      if (row.departmentName) {
        const departmentId = departmentByIdName.get(normalizeName(row.departmentName));
        if (!departmentId) {
          errors.push({
            row: row.row,
            field: 'departmentName',
            message: `Unknown department ${row.departmentName}`,
          });
          continue;
        }
        row.departmentIdReady = departmentId;
      }

      const existingByNumberRow = existingByNumber.get(row.employeeNumber);
      if (existingByNumberRow && job.mode === 'create_only') {
        errors.push({
          row: row.row,
          field: 'employeeNumber',
          message: 'Employee number already exists',
        });
        continue;
      }
      prepared.push({
        ...row,
        departmentId: row.departmentIdReady ?? null,
        employeeId: existingByNumberRow?.id ?? randomUUID(),
        isUpdate: Boolean(existingByNumberRow),
      });
    }

    if (errors.length > 0) return this.failJob(job, principal, errors);

    let successRows = 0;
    for (const chunk of chunkRows(prepared, IMPORT_WRITE_CHUNK_SIZE)) {
      try {
        const committed = await this.prisma.$transaction(async (tx) => {
          await tx.$executeRaw`SELECT set_config('app.tenant_id', ${principal.tenantId}, true)`;

          const creates = chunk.filter((row) => !row.isUpdate);
          if (creates.length > 0) {
            await tx.employee.createMany({
              data: creates.map((row) => ({
                id: row.employeeId,
                tenantId: principal.tenantId,
                employeeNumber: row.employeeNumber,
                firstName: row.firstName,
                lastName: row.lastName,
                workEmail: row.workEmail,
                status: row.status,
                departmentId: row.departmentId,
                createdById: principal.id,
                updatedById: principal.id,
              })),
            });
          }

          for (const row of chunk.filter((item) => item.isUpdate)) {
            await tx.employee.update({
              where: { id: row.employeeId },
              data: {
                firstName: row.firstName,
                lastName: row.lastName,
                workEmail: row.workEmail,
                status: row.status,
                departmentId: row.departmentId,
                updatedById: principal.id,
                version: { increment: 1 },
              },
            });
          }

          await tx.auditEvent.createMany({
            data: chunk.map((row) => ({
              tenantId: principal.tenantId,
              actorUserId: principal.id,
              actorType: 'user' as const,
              action: row.isUpdate ? 'employee.import_updated' : 'employee.imported',
              resourceType: 'employee',
              resourceId: row.employeeId,
              after: toJson({
                employeeNumber: row.employeeNumber,
                source: 'csv_import',
                jobId: job.id,
                row: row.row,
              }),
              metadata: {} as Prisma.InputJsonValue,
              correlationId: getRequestContext().correlationId || undefined,
              requestId: getRequestContext().requestId || undefined,
            })),
          });

          await this.outbox.publishMany(
            chunk.map((row) => ({
              tenantId: principal.tenantId,
              eventType: row.isUpdate ? 'employee.updated' : 'employee.created',
              aggregateType: 'employee',
              aggregateId: row.employeeId,
              payload: { source: 'csv_import', jobId: job.id, row: row.row },
            })),
            tx,
          );

          return chunk.length;
        }, IMPORT_TRANSACTION_OPTIONS);
        successRows += committed;
      } catch (error) {
        errors.push({
          row: chunk[0]?.row ?? 0,
          field: 'file',
          message: 'Database write failed; import was not completed',
        });
        await this.failJob(
          job,
          principal,
          errors,
        ).catch(() => undefined);
        throw error;
      }
    }

    const finalStatus = errors.length > 0 ? 'failed' : 'completed';
    const result = await this.prisma.$transaction(async (tx) => {
      const record = await tx.importJob.update({
        where: { id },
        data: {
          status: finalStatus,
          totalRows: dataRows.length,
          successRows,
          errorRows: errors.length,
          errors: toJsonArray(errors),
          completedAt: new Date(),
        },
      });
      await this.outbox.publish(
        {
          tenantId: principal.tenantId,
          eventType: finalStatus === 'failed' ? 'import.failed' : 'import.completed',
          aggregateType: 'import_job',
          aggregateId: job.id,
          payload: { totalRows: dataRows.length, successRows, errorRows: errors.length },
        },
        tx,
      );
      return record;
    }, IMPORT_TRANSACTION_OPTIONS);

    return this.toListItem(result);
  }

  async list(
    query: ImportQueryDto,
    principal: AuthenticatedUser,
  ): Promise<CollectionResponse<ImportJobListItem>> {
    const where: Prisma.ImportJobWhereInput = { tenantId: principal.tenantId };
    const [rows, total] = await this.prisma.$transaction([
      this.prisma.importJob.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (query.page - 1) * query.pageSize,
        take: query.pageSize,
      }),
      this.prisma.importJob.count({ where }),
    ]);
    return {
      data: rows.map((row) => this.toListItem(row)),
      meta: {
        page: query.page,
        pageSize: query.pageSize,
        total,
        totalPages: Math.max(1, Math.ceil(total / query.pageSize)),
      },
    };
  }

  private parseRow(
    header: string[],
    cells: string[],
    rowNumber: number,
    errors: ImportError[],
  ): ParsedEmployeeRow {
    const errorCountBefore = errors.length;
    const value = (column: string): string => {
      const index = header.indexOf(column);
      return index < 0 ? '' : (cells[index] ?? '').trim();
    };
    const employeeNumber = value('employeeNumber');
    const firstName = value('firstName');
    const lastName = value('lastName');
    const workEmail = value('workEmail') || null;
    const departmentName = value('departmentName') || null;
    const statusValue = value('status') || 'draft';

    for (const [field, cell] of Object.entries({
      employeeNumber,
      firstName,
      lastName,
      workEmail: workEmail ?? '',
      departmentName: departmentName ?? '',
      status: statusValue,
    })) {
      if (/^[=+@]/.test(cell)) {
        errors.push({ row: rowNumber, field, message: 'Formula-style values are not allowed' });
      }
    }
    if (!/^[A-Z0-9-]{3,40}$/i.test(employeeNumber)) {
      errors.push({ row: rowNumber, field: 'employeeNumber', message: 'Invalid employee number' });
    }
    if (!firstName) errors.push({ row: rowNumber, field: 'firstName', message: 'Required' });
    if (!lastName) errors.push({ row: rowNumber, field: 'lastName', message: 'Required' });
    if (workEmail && !/^\S+@\S+\.\S+$/.test(workEmail)) {
      errors.push({ row: rowNumber, field: 'workEmail', message: 'Invalid email' });
    }
    const status = EMPLOYEE_STATUSES.includes(statusValue as EmployeeStatus)
      ? (statusValue as EmployeeStatus)
      : 'draft';
    if (status !== statusValue) {
      errors.push({ row: rowNumber, field: 'status', message: 'Invalid employee status' });
    }
    return {
      row: rowNumber,
      employeeNumber,
      firstName,
      lastName,
      workEmail,
      departmentName,
      status,
      invalid: errors.length > errorCountBefore,
      departmentIdReady: null,
    };
  }

  private async failJob(
    job: ImportJobRecord,
    principal: AuthenticatedUser,
    errors: ImportError[],
  ): Promise<ImportJobListItem> {
    const updated = await this.prisma.$transaction(async (tx) => {
      const record = await tx.importJob.update({
        where: { id: job.id },
        data: {
          status: 'failed',
          errorRows: errors.length,
          errors: toJsonArray(errors),
          completedAt: new Date(),
        },
      });
      await this.outbox.publish(
        {
          tenantId: principal.tenantId,
          eventType: 'import.failed',
          aggregateType: 'import_job',
          aggregateId: job.id,
          payload: { errorRows: errors.length },
        },
        tx,
      );
      return record;
    }, IMPORT_TRANSACTION_OPTIONS);
    return this.toListItem(updated);
  }

  private async findRecord(id: string, principal: AuthenticatedUser): Promise<ImportJobRecord> {
    const job = await this.prisma.importJob.findFirst({
      where: { AND: [{ tenantId: principal.tenantId }, { id }] },
    });
    if (!job) throw new AppError(404, 'IMPORT_JOB_NOT_FOUND', 'Import job was not found');
    return job;
  }

  private toListItem(job: ImportJobRecord): ImportJobListItem {
    return {
      id: job.id,
      type: job.type,
      mode: job.mode,
      status: job.status,
      idempotencyKey: job.idempotencyKey,
      totalRows: job.totalRows,
      successRows: job.successRows,
      errorRows: job.errorRows,
      errors: Array.isArray(job.errors)
        ? (job.errors as unknown as Array<Record<string, unknown>>)
        : [],
      createdAt: job.createdAt.toISOString(),
      startedAt: job.startedAt?.toISOString() ?? null,
      completedAt: job.completedAt?.toISOString() ?? null,
    };
  }
}

function parseCsv(input: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;
  for (let index = 0; index < input.length; index += 1) {
    const char = input[index];
    if (char === '"') {
      if (inQuotes && input[index + 1] === '"') {
        field += '"';
        index += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      row.push(field);
      field = '';
    } else if ((char === '\n' || char === '\r') && !inQuotes) {
      if (char === '\r' && input[index + 1] === '\n') index += 1;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += char;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((cells) => cells.some((cell) => cell.trim().length > 0));
}

function normalizeName(value: string): string {
  return value.trim().toLowerCase();
}

function chunkRows<T>(rows: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let index = 0; index < rows.length; index += size) {
    chunks.push(rows.slice(index, index + size));
  }
  return chunks;
}

function toJson(value: Record<string, unknown>): Prisma.InputJsonValue {
  return JSON.parse(JSON.stringify(value)) as Prisma.InputJsonValue;
}

function toJsonArray(value: ImportError[]): Prisma.InputJsonValue {
  return JSON.parse(JSON.stringify(value)) as Prisma.InputJsonValue;
}

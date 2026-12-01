import { buildPrincipal, type PrincipalUser } from './principal.service';

describe('buildPrincipal', () => {
  it('builds a principal from eager-loaded roles and permissions', () => {
    const user = {
      id: 'user-1',
      tenantId: 'tenant-1',
      email: 'admin@example.com',
      firstName: 'Ada',
      lastName: 'Lovelace',
      employeeId: 'employee-1',
      permissionVersion: 3,
      userRoles: [
        {
          scopeType: 'tenant',
          scopeRefId: null,
          role: {
            key: 'tenant_admin',
            rolePermissions: [
              { permission: { key: 'employees.read' } },
              { permission: { key: 'employees.read' } },
              { permission: { key: 'users.manage' } },
            ],
          },
        },
      ],
    } as unknown as PrincipalUser;

    expect(buildPrincipal(user)).toEqual({
      id: 'user-1',
      tenantId: 'tenant-1',
      email: 'admin@example.com',
      firstName: 'Ada',
      lastName: 'Lovelace',
      employeeId: 'employee-1',
      permissionVersion: 3,
      roles: ['tenant_admin'],
      permissions: ['employees.read', 'users.manage'],
      scopes: [{ type: 'tenant', refId: null }],
    });
  });
});

import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { UpdateRolePermissionsDto } from './admin.dto';

describe('UpdateRolePermissionsDto', () => {
  it('validates permissionKeys from the request body without requiring roleId', async () => {
    const dto = plainToInstance(UpdateRolePermissionsDto, { permissionKeys: ['users.read'] });

    await expect(validate(dto)).resolves.toHaveLength(0);
  });

  it('rejects unknown permission keys', async () => {
    const dto = plainToInstance(UpdateRolePermissionsDto, {
      permissionKeys: ['unknown.permission'],
    });
    const errors = await validate(dto);

    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('permissionKeys');
  });
});

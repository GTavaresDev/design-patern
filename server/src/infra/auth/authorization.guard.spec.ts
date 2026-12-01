import { ForbiddenException, type ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthorizationGuard } from './authorization.guard.js';

const { permissionResponse } = vi.hoisted(() => ({
  permissionResponse: vi.fn(async () => ({ data: true, error: null })),
}));
vi.mock('../database/supabase.js', () => ({
  createSupabaseClient: () => ({ rpc: permissionResponse }),
}));

function context(mode: unknown, userId = 'user') {
  const request = { identity: { userId, accessToken: userId } };
  const executionContext = {
    getHandler: () => null,
    getClass: () => null,
    switchToHttp: () => ({ getRequest: () => request }),
  } as unknown as ExecutionContext;
  const reflector = { getAllAndOverride: () => mode } as unknown as Reflector;
  return { executionContext, reflector };
}

describe('AuthorizationGuard', () => {
  beforeEach(() => permissionResponse.mockResolvedValue({ data: true, error: null }));

  it('rejects a route without access declaration', async () => {
    const { executionContext, reflector } = context(undefined);
    await expect(new AuthorizationGuard(reflector).canActivate(executionContext)).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('denies a permission revoked while the JWT is still valid', async () => {
    const { executionContext, reflector } = context({ kind: 'permissions', permissions: ['services:read'] });
    const guard = new AuthorizationGuard(reflector);
    await expect(guard.canActivate(executionContext)).resolves.toBe(true);
    permissionResponse.mockResolvedValueOnce({ data: false, error: null });
    await expect(guard.canActivate(executionContext)).rejects.toBeInstanceOf(ForbiddenException);
  });
});

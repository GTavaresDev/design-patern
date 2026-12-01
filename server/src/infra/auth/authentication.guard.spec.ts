import { UnauthorizedException, type ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthenticationGuard } from './authentication.guard.js';
import { TokenVerifier } from './token-verifier.js';

function context(authorization?: string) {
  const request = { headers: { authorization }, identity: undefined as unknown };
  const executionContext = {
    getHandler: () => null,
    getClass: () => null,
    switchToHttp: () => ({ getRequest: () => request }),
  } as unknown as ExecutionContext;
  return { request, executionContext };
}

describe('AuthenticationGuard', () => {
  const reflector = { getAllAndOverride: () => ({ kind: 'authenticated' }) } as unknown as Reflector;
  const verifier = { verify: vi.fn(async () => 'user-id') } as unknown as TokenVerifier;
  const guard = new AuthenticationGuard(reflector, verifier);

  it('rejects requests without Bearer', async () => {
    await expect(guard.canActivate(context().executionContext)).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('rejects invalid tokens', async () => {
    vi.spyOn(verifier, 'verify').mockRejectedValueOnce(new UnauthorizedException());
    await expect(guard.canActivate(context('Bearer invalid').executionContext)).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('attaches only verified identity and the request token', async () => {
    const { request, executionContext } = context('Bearer valid');
    await expect(guard.canActivate(executionContext)).resolves.toBe(true);
    expect(request.identity).toEqual({ userId: 'user-id', accessToken: 'valid' });
  });
});

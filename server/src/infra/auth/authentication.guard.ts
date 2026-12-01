import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ACCESS_MODE, type AccessMode } from './access.decorator.js';
import type { AuthenticatedRequest } from './authenticated-request.js';
import { TokenVerifier } from './token-verifier.js';

@Injectable()
export class AuthenticationGuard implements CanActivate {
  constructor(private readonly reflector: Reflector, private readonly verifier: TokenVerifier) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const mode = this.reflector.getAllAndOverride<AccessMode>(ACCESS_MODE, [context.getHandler(), context.getClass()]);
    if (mode?.kind === 'public') return true;
    if (!mode) throw new UnauthorizedException();
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const authorization = request.headers.authorization;
    if (!authorization || !/^Bearer [^ ]+$/.test(authorization)) throw new UnauthorizedException();
    const accessToken = authorization.slice(7);
    const userId = await this.verifier.verify(accessToken);
    request.identity = { userId, accessToken };
    return true;
  }
}

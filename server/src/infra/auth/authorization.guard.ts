import { CanActivate, ExecutionContext, ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ACCESS_MODE, type AccessMode } from './access.decorator.js';
import type { AuthenticatedRequest } from './authenticated-request.js';
import { createSupabaseClient } from '../database/supabase.js';

@Injectable()
export class AuthorizationGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const mode = this.reflector.getAllAndOverride<AccessMode>(ACCESS_MODE, [context.getHandler(), context.getClass()]);
    if (!mode) throw new ForbiddenException();
    if (mode.kind === 'public') return true;
    const identity = context.switchToHttp().getRequest<AuthenticatedRequest>().identity;
    if (!identity) throw new UnauthorizedException();
    if (mode.kind === 'authenticated') return true;
    if (mode.permissions.length === 0) throw new ForbiddenException();
    const supabase = createSupabaseClient(identity.accessToken);
    for (const permission of mode.permissions) {
      const { data, error } = await supabase.rpc('current_user_has_permission', { required_permission: permission });
      if (error) throw new ForbiddenException();
      if (data !== true) throw new ForbiddenException();
    }
    return true;
  }
}

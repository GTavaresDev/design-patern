import { SetMetadata } from '@nestjs/common';

export const ACCESS_MODE = 'access_mode';
export const Public = () => SetMetadata(ACCESS_MODE, { kind: 'public' as const });
export const Authenticated = () => SetMetadata(ACCESS_MODE, { kind: 'authenticated' as const });
export const RequirePermissions = (...permissions: string[]) =>
  SetMetadata(ACCESS_MODE, { kind: 'permissions' as const, permissions });

export type AccessMode =
  | { kind: 'public' }
  | { kind: 'authenticated' }
  | { kind: 'permissions'; permissions: string[] };

import type { Request } from 'express';

export interface AuthenticatedRequest extends Request {
  identity?: { userId: string; accessToken: string };
}

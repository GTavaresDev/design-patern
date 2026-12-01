import { Injectable, UnauthorizedException } from '@nestjs/common';
import { createSupabaseClient } from '../database/supabase.js';

@Injectable()
export class TokenVerifier {
  async verify(token: string): Promise<string> {
    try {
      const [header] = token.split('.');
      if (!header) throw new Error('Missing JWT header');
      const parsed = JSON.parse(Buffer.from(header, 'base64url').toString()) as { alg?: string };
      if (!parsed.alg || !['RS256', 'ES256', 'HS256'].includes(parsed.alg)) throw new Error('Unsupported algorithm');
      const { data, error } = await createSupabaseClient(token).auth.getClaims(token);
      if (error || !data?.claims) throw new Error('Invalid JWT');
      const claims = data.claims;
      const expectedIssuer = `${process.env.SUPABASE_URL?.replace(/\/$/, '')}/auth/v1`;
      if (claims.iss !== expectedIssuer || claims.aud !== 'authenticated') throw new Error('Wrong issuer or audience');
      if (!claims.sub || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(claims.sub)) throw new Error('Missing identity');
      if (typeof claims.exp !== 'number' || claims.exp <= Math.floor(Date.now() / 1000)) throw new Error('Expired JWT');
      return claims.sub;
    } catch {
      throw new UnauthorizedException();
    }
  }
}

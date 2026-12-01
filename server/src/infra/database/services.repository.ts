import { Inject, Injectable, Scope, UnauthorizedException } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import type { AuthenticatedRequest } from '../auth/authenticated-request.js';
import { createSupabaseClient } from './supabase.js';
import type { Service } from '../../domain/services/service.js';
import type { ServicesReader } from '../../domain/services/services-reader.js';
import { ServiceDataAccessError } from '../../domain/services/service-data-access.error.js';

@Injectable({ scope: Scope.REQUEST })
export class ServicesRepository implements ServicesReader {
  constructor(@Inject(REQUEST) private readonly request: AuthenticatedRequest) {}

  async findAll(): Promise<Service[]> {
    try {
      if (!this.request.identity) throw new UnauthorizedException();
      const { data, error } = await createSupabaseClient(this.request.identity.accessToken)
        .from('services')
        .select('id, name')
        .order('id');

      if (error) throw error;

      return data.map((service) => ({ id: service.id, name: service.name }));
    } catch (cause) {
      throw new ServiceDataAccessError(cause);
    }
  }
}

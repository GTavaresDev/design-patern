import type { Service } from './service.js';

export interface ServicesReader {
  findAll(): Promise<Service[]>;
}

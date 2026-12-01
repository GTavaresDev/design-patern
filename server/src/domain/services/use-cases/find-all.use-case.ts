import type { Service } from '../service.js';
import type { ServicesReader } from '../services-reader.js';

export class FindAllServicesUseCase {
  constructor(private readonly servicesReader: ServicesReader) {}

  findAll(): Promise<Service[]> {
    return this.servicesReader.findAll();
  }
}

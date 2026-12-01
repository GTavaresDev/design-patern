import type { Service } from "../domain/service";

export interface ServiceCatalog {
  listAll(): Promise<Service[]>;
}

export function listAllServices(catalog: ServiceCatalog): Promise<Service[]> {
  return catalog.listAll();
}

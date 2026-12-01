import { describe, expect, it, vi } from "vitest";
import type { ServiceCatalog } from "./list-services.use-case";
import { listAllServices } from "./list-services.use-case";

describe("listAllServices", () => {
  it("retorna os serviços fornecidos pelo contrato", async () => {
    const services = [{ id: 1, name: "Corte" }];
    const listAll = vi.fn(async () => services);
    const catalog: ServiceCatalog = { listAll };

    await expect(listAllServices(catalog)).resolves.toEqual(services);
    expect(listAll).toHaveBeenCalledOnce();
  });

  it("propaga falhas da porta", async () => {
    const failure = new Error("Falha ao listar serviços");
    const catalog: ServiceCatalog = {
      listAll: async () => { throw failure; },
    };

    await expect(listAllServices(catalog)).rejects.toBe(failure);
  });
});

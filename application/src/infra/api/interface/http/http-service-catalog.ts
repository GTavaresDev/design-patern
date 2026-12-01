import "server-only";
import { z } from "zod";
import type { Service } from "@/core/domain/service";
import type { ServiceCatalog } from "@/core/use-cases/list-services.use-case";
import { DataAccessError } from "@/core/errors/data-access.error";

const serviceResponseSchema = z.array(
  z.object({ id: z.number(), name: z.string() }),
);

export function createHttpServiceCatalog(baseUrl: string, accessToken: string): ServiceCatalog {
  return {
    async listAll(): Promise<Service[]> {
      try {
        const url = new URL("/services", baseUrl).toString();
        const response = await fetch(url, {
          cache: "no-store",
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        if (!response.ok) {
          throw new Error(`Service API returned ${response.status}`);
        }

        const responseData = serviceResponseSchema.parse(await response.json());
        return responseData.map((service) => ({
          id: service.id,
          name: service.name,
        }));
      } catch (cause) {
        throw new DataAccessError("SERVICE_LIST_FAILED", cause);
      }
    },
  };
}

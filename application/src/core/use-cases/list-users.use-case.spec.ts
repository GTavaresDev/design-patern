import { describe, expect, it, vi } from "vitest";
import type { UserRepository } from "./list-users.use-case";
import { listAllUsers } from "./list-users.use-case";

describe("listAllUsers", () => {
  it("retorna os usuários fornecidos pelo contrato", async () => {
    const users = [{ id: 1, name: "Ana" }];
    const list = vi.fn(async () => users);
    const repository: UserRepository = { list };

    await expect(listAllUsers(repository)).resolves.toEqual(users);
    expect(list).toHaveBeenCalledOnce();
  });

  it("propaga falhas da porta", async () => {
    const failure = new Error("Falha ao listar usuários");
    const repository: UserRepository = {
      list: async () => { throw failure; },
    };

    await expect(listAllUsers(repository)).rejects.toBe(failure);
  });
});

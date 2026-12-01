import "server-only";
import { z } from "zod";
import type { User } from "@/core/domain/user";
import type { UserRepository } from "@/core/use-cases/list-users.use-case";
import { DataAccessError } from "@/core/errors/data-access.error";
import type { SupabaseClient } from "@supabase/supabase-js";

const userResponseSchema = z.array(
  z.object({ id: z.number(), name: z.string() }),
);

export function createUserRepository(supabase: SupabaseClient): UserRepository {
  return {
    async list(): Promise<User[]> {
      try {
        const { data, error } = await supabase
          .from("users")
          .select("id, name")
          .order("id");

        if (error) throw error;

        const users = userResponseSchema.parse(data);
        return users.map((user) => ({ id: user.id, name: user.name }));
      } catch (cause) {
        throw new DataAccessError("USER_LIST_FAILED", cause);
      }
    },
  };
}

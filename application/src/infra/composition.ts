import "server-only";
import { listAllUsers as executeListAllUsers } from "@/core/use-cases/list-users.use-case";
import { listAllServices as executeListAllServices } from "@/core/use-cases/list-services.use-case";
import { createUserRepository } from "@/infra/database/repository/user-repository";
import { createHttpServiceCatalog } from "@/infra/api/interface/http/http-service-catalog";
import { requireSession } from "@/infra/auth/session";
import { redirect } from "next/navigation";

function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

export async function listAllUsers() {
  const { supabase } = await requireSession();
  const { data: allowed, error } = await supabase.rpc("current_user_has_permission", {
    required_permission: "users:read",
  });
  if (error || allowed !== true) redirect("/forbidden");
  return executeListAllUsers(createUserRepository(supabase));
}

export async function listAllServices() {
  const { accessToken } = await requireSession();
  const baseUrl = requiredEnv("SERVICES_API_URL");
  return executeListAllServices(createHttpServiceCatalog(baseUrl, accessToken));
}

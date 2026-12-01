import "server-only";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "./server";

export async function requireSession() {
  const supabase = await createServerSupabaseClient();
  const { data: claims, error } = await supabase.auth.getClaims();
  if (error || !claims?.claims.sub) redirect("/login");
  const { data: session } = await supabase.auth.getSession();
  if (!session.session?.access_token) redirect("/login");
  return { supabase, accessToken: session.session.access_token };
}

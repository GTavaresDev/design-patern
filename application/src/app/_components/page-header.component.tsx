"use client";

import { usePathname } from "next/navigation";

const titles: Record<string, string> = {
  "/": "Início",
  "/dashboard": "Dashboard",
  "/login": "Login",
  "/services": "Serviços",
  "/users": "Usuários",
  "/forbidden": "Acesso negado",
};

export function PageHeader() {
  const pathname = usePathname();
  const normalizedPathname = pathname.replace(/\/$/, "") || "/";
  const title = titles[normalizedPathname] ?? "Página não encontrada";

  return (
    <header className="border-b border-zinc-200 px-6 py-5">
      <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
    </header>
  );
}

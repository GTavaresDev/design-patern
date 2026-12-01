import Image from "next/image";
import Link from "next/link";
import { LayoutDashboard, List, LogOut, UsersRound } from "lucide-react";
import { logout } from "../login/actions";

export function Sidebar() {
  return (
    <aside className="sticky top-0 flex h-screen w-44 shrink-0 flex-col border-r border-zinc-200 px-3 py-4 sm:w-60 sm:px-4">
      <Link
        href="/"
        className="flex items-center gap-3"
        aria-label="GTDS — início"
      >
        <Image
          src="/logo.jpeg"
          alt="Logo GTDS"
          width={44}
          height={44}
          className="rounded-full object-cover"
          priority
        />
        <span className="text-xl font-semibold tracking-tight">GTDS</span>
      </Link>
      <nav
        aria-label="Navegação principal"
        className="mt-8 flex flex-col gap-1"
      >
        <Link
          href="/dashboard"
          className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-zinc-100"
        >
          <LayoutDashboard aria-hidden="true" className="size-4 shrink-0" />
          Dashboard
        </Link>
        <Link
          href="/services"
          className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-zinc-100"
        >
          <List aria-hidden="true" className="size-4 shrink-0" />
          Serviços
        </Link>
        <Link
          href="/users"
          className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-zinc-100"
        >
          <UsersRound aria-hidden="true" className="size-4 shrink-0" />
          Usuários
        </Link>
      </nav>
      <form action={logout} className="mt-auto flex justify-start">
        <button type="submit" aria-label="Sair do sistema" title="Sair do sistema" className="flex size-10 items-center justify-center rounded-md text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600">
          <LogOut aria-hidden="true" className="size-5" />
        </button>
      </form>
    </aside>
  );
}

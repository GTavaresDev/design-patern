import { connection } from "next/server";
import { listAllUsers } from "@/infra/composition";
import { EmptyState } from "@/components/ui/empty-state";

export async function UserList() {
  await connection();
  const users = await listAllUsers();
  let countLabel = "usuários";
  if (users.length === 1) {
    countLabel = "usuário";
  }

  return (
    <section className="mx-auto w-full max-w-4xl px-6 py-8">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-violet-700">Pessoas</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900">
            Usuários cadastrados
          </h2>
        </div>
        <span className="rounded-full bg-violet-50 px-3 py-1 text-sm font-medium text-violet-700">
          {users.length} {countLabel}
        </span>
      </div>

      {users.length === 0 && (
        <EmptyState title="Nenhum usuário ainda" description="Os usuários cadastrados aparecerão aqui." />
      )}
      {users.length > 0 && <ul className="divide-y divide-zinc-100 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
        {users.map((user) => (
          <li key={user.id} className="flex items-center gap-4 px-5 py-4">
            <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-semibold text-violet-700">
              {user.name.trim().charAt(0).toLocaleUpperCase("pt-BR")}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-zinc-900">{user.name}</p>
            </div>
            <span className="shrink-0 text-sm text-zinc-500">ID #{user.id}</span>
          </li>
        ))}
      </ul>}
    </section>
  );
}

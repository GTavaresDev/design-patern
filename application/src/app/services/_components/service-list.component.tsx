import { connection } from "next/server";
import { listAllServices } from "@/infra/composition";
import { EmptyState } from "@/components/ui/empty-state";

export async function ServiceList() {
  await connection();
  const services = await listAllServices();
  let countLabel = "serviços";
  if (services.length === 1) {
    countLabel = "serviço";
  }

  return (
    <section className="mx-auto w-full max-w-4xl px-6 py-8">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-violet-700">Catálogo</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900">
            Serviços disponíveis
          </h2>
        </div>
        <span className="rounded-full bg-violet-50 px-3 py-1 text-sm font-medium text-violet-700">
          {services.length} {countLabel}
        </span>
      </div>

      {services.length === 0 && (
        <EmptyState title="Nenhum serviço ainda" description="Os serviços disponíveis aparecerão aqui." />
      )}
      {services.length > 0 && <ul className="divide-y divide-zinc-100 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
        {services.map((service) => (
          <li key={service.id} className="flex items-center gap-4 px-5 py-4">
            <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-semibold text-violet-700">
              {service.name.trim().charAt(0).toLocaleUpperCase("pt-BR")}
            </span>
            <p className="min-w-0 flex-1 truncate font-medium text-zinc-900">
              {service.name}
            </p>
            <span className="shrink-0 text-sm text-zinc-500">ID #{service.id}</span>
          </li>
        ))}
      </ul>}
    </section>
  );
}

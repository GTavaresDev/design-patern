import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";

export function ListSkeleton() {
  return (
    <section aria-busy="true" aria-label="Carregando lista" className="relative mx-auto w-full max-w-4xl px-6 py-8">
      <div aria-hidden="true">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div className="space-y-3">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-7 w-52" />
          </div>
          <Skeleton className="h-7 w-24 rounded-full" />
        </div>
        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
          {Array.from({ length: 5 }, (_, index) => (
            <div key={index} className="flex h-[76px] items-center gap-4 border-b border-zinc-100 px-5 last:border-b-0">
              <Skeleton className="size-11 shrink-0 rounded-full" />
              <Skeleton className="h-4 w-40 max-w-[45%]" />
              <Skeleton className="ml-auto h-4 w-14" />
            </div>
          ))}
        </div>
      </div>
      <div className="fixed inset-y-0 right-0 left-44 z-10 flex items-center justify-center bg-white/30 backdrop-blur-sm sm:left-60" role="status">
        <div className="flex flex-col items-center gap-3 rounded-xl bg-white/80 px-5 py-4 shadow-sm">
          <Spinner className="size-9 text-violet-700" />
          <span className="text-sm font-medium text-zinc-700">Carregando...</span>
        </div>
      </div>
    </section>
  );
}

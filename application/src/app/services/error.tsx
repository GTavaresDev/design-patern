"use client";

import { ErrorState } from "@/components/ui/error-state";

export default function ServicesError({ reset }: { reset: () => void }) {
  return (
    <div className="px-6 py-8">
      <ErrorState onRetry={reset} message="Não foi possível carregar os serviços. Tente novamente." />
    </div>
  );
}

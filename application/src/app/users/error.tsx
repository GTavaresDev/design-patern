"use client";

import { ErrorState } from "@/components/ui/error-state";

export default function UsersError({ reset }: { reset: () => void }) {
  return (
    <div className="px-6 py-8">
      <ErrorState onRetry={reset} message="Não foi possível carregar os usuários. Tente novamente." />
    </div>
  );
}

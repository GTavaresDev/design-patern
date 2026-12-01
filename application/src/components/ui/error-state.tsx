"use client";

type ErrorStateProps = {
  onRetry: () => void;
  message?: string;
};

export function ErrorState({ onRetry, message = "Não foi possível carregar os dados. Tente novamente." }: ErrorStateProps) {
  return (
    <div role="alert" className="mx-auto flex w-full max-w-4xl flex-col items-center rounded-xl border border-red-200 bg-red-50 px-6 py-10 text-center">
      <h2 className="text-lg font-semibold text-zinc-900">Ocorreu um erro</h2>
      <p className="mt-2 text-sm text-zinc-600">{message}</p>
      <button type="button" onClick={onRetry} className="mt-5 rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700">
        Tentar novamente
      </button>
    </div>
  );
}

import { login } from "./actions";

export const metadata = { title: "Login | GTDS" };

export const instant = false;

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const params = await searchParams;
  return (
    <div className="grid min-h-[calc(100dvh-69px)] place-items-center px-6 py-8 lg:fixed lg:inset-0 lg:z-10 lg:min-h-0 lg:pointer-events-none">
      <div className="w-full max-w-sm space-y-6 lg:pointer-events-auto">
        <h1 className="text-center text-2xl font-semibold">Entrar</h1>
        <form action={login} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1">E-mail<input name="email" type="email" required autoComplete="email" className="rounded border p-2" /></label>
          <label className="flex flex-col gap-1">Senha<input name="password" type="password" required autoComplete="current-password" className="rounded border p-2" /></label>
          {params.error === "1" && <p role="alert" className="text-sm font-medium text-red-600">E-mail ou senha inválidos.</p>}
          <button type="submit" className="rounded bg-zinc-900 p-2 text-white">Entrar</button>
        </form>
      </div>
    </div>
  );
}

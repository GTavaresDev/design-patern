import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>Página não encontrada</h1>
      <p>O endereço que você acessou não existe.</p>
      <Link href="/">Voltar para o início</Link>
    </main>
  );
}

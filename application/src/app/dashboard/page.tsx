import { Suspense } from "react";
import { connection } from "next/server";
import { Layers3, UsersRound } from "lucide-react";
import { listAllServices, listAllUsers } from "@/infra/composition";
import { ListSkeleton } from "@/components/ui/list-skeleton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardCharts } from "./_components/dashboard-charts";

async function DashboardContent() {
  await connection();
  const [userList, serviceList] = await Promise.all([listAllUsers(), listAllServices()]);
  const users = userList.length;
  const services = serviceList.length;

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 lg:h-[calc(100dvh-73px)] lg:overflow-hidden">
      <div>
        <p className="text-sm font-medium text-violet-700">Visão geral</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900">Bem-vindo ao sistema</h2>
        <p className="mt-1 text-sm text-zinc-500">Acompanhe os usuários cadastrados e os serviços disponíveis.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader className="flex-row items-center justify-between px-5 pt-4">
            <CardTitle className="text-sm font-medium text-zinc-500">Usuários</CardTitle>
            <UsersRound aria-hidden="true" className="size-5 text-violet-600" />
          </CardHeader>
          <CardContent className="px-5 pb-4 pt-2">
            <p className="text-3xl font-semibold tabular-nums text-zinc-900">{users}</p>
            <CardDescription className="mt-1">cadastrados no sistema</CardDescription>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex-row items-center justify-between px-5 pt-4">
            <CardTitle className="text-sm font-medium text-zinc-500">Serviços</CardTitle>
            <Layers3 aria-hidden="true" className="size-5 text-sky-500" />
          </CardHeader>
          <CardContent className="px-5 pb-4 pt-2">
            <p className="text-3xl font-semibold tabular-nums text-zinc-900">{services}</p>
            <CardDescription className="mt-1">disponíveis no catálogo</CardDescription>
          </CardContent>
        </Card>
      </div>
      <DashboardCharts users={users} services={services} />
    </div>
  );
}

export default function DashboardPage() {
  return <Suspense fallback={<ListSkeleton />}><DashboardContent /></Suspense>;
}

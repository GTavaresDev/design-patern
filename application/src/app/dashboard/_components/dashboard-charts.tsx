"use client";

import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";

const config = {
  users: { label: "Usuários", color: "#8b5cf6" },
  services: { label: "Serviços", color: "#0ea5e9" },
} satisfies ChartConfig;

export function DashboardCharts({ users, services }: { users: number; services: number }) {
  const total = users + services;
  const data = [
    { category: "Usuários", value: users, fill: config.users.color },
    { category: "Serviços", value: services, fill: config.services.color },
  ];
  return (
    <div className="grid gap-4 lg:min-h-0 lg:flex-1 lg:grid-cols-2">
      <Card className="flex min-h-0 flex-col">
        <CardHeader className="px-5 pt-4">
          <CardDescription>Comparativo</CardDescription>
          <CardTitle>Quantidade por categoria</CardTitle>
        </CardHeader>
        <CardContent className="min-h-0 flex-1 px-5 pb-4 pt-3">
          <ChartContainer className="h-44 lg:h-full lg:min-h-0" role="img" aria-label={`${users} usuários e ${services} serviços em barras`}>
            <BarChart accessibilityLayer data={data} margin={{ left: 0, right: 12 }}>
              <CartesianGrid vertical={false} stroke="#e4e4e7" />
              <XAxis dataKey="category" axisLine={false} tickLine={false} tickMargin={10} />
              <YAxis allowDecimals={false} axisLine={false} tickLine={false} width={30} />
              <ChartTooltip content={<ChartTooltipContent config={config} />} />
              <Bar dataKey="value" name="Quantidade" radius={[6, 6, 0, 0]}>
                {data.map((entry) => <Cell key={entry.category} fill={entry.fill} />)}
              </Bar>
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="flex min-h-0 flex-col">
        <CardHeader className="px-5 pt-4">
          <CardDescription>Distribuição</CardDescription>
          <CardTitle>Participação no total</CardTitle>
        </CardHeader>
        <CardContent className="flex min-h-0 flex-1 flex-col px-5 pb-4 pt-3">
          {total === 0 ? (
            <div className="flex h-44 items-center justify-center text-sm text-zinc-500 lg:h-full">Ainda não há dados para o gráfico.</div>
          ) : (
            <ChartContainer className="h-44 lg:min-h-0 lg:flex-1" role="img" aria-label={`${users} usuários e ${services} serviços em gráfico circular`}>
              <PieChart>
                <Pie data={data} dataKey="value" nameKey="category" innerRadius={40} outerRadius={70} paddingAngle={2}>
                  {data.map((entry) => <Cell key={entry.category} fill={entry.fill} />)}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent config={config} />} />
              </PieChart>
            </ChartContainer>
          )}
          <div className="mt-1 flex justify-center gap-6 text-xs text-zinc-600">
            <span><span className="mr-2 inline-block size-2.5 rounded-full bg-violet-500" />Usuários: {users}</span>
            <span><span className="mr-2 inline-block size-2.5 rounded-full bg-sky-500" />Serviços: {services}</span>
          </div>
        </CardContent>
      </Card>

    </div>
  );
}

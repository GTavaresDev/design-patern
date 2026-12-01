"use client";

import * as React from "react";
import { ResponsiveContainer, Tooltip } from "recharts";
import { cn } from "@/lib/utils";

type ChartConfig = Record<string, { label: string; color: string }>;

function ChartContainer({ className, children, ...props }: React.ComponentProps<"div"> & { children: React.ReactElement }) {
  return (
    <div data-slot="chart" className={cn("h-64 w-full", className)} {...props}>
      <ResponsiveContainer width="100%" height="100%">{children}</ResponsiveContainer>
    </div>
  );
}

function ChartTooltipContent({ active, payload, label, config }: {
  active?: boolean;
  payload?: readonly { name?: string; value?: number | string; color?: string; dataKey?: string | number }[];
  label?: string | number;
  config: ChartConfig;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs shadow-md">
      {label !== undefined && <p className="mb-1 font-medium text-zinc-900">{label}</p>}
      {payload.map((item, index) => (
        <div key={`${item.dataKey ?? item.name ?? index}`} className="flex items-center justify-between gap-5 py-0.5">
          <span className="flex items-center gap-2 text-zinc-600"><span className="size-2 rounded-full" style={{ backgroundColor: item.color }} />{config[String(item.dataKey)]?.label ?? item.name}</span>
          <strong className="tabular-nums text-zinc-900">{item.value}</strong>
        </div>
      ))}
    </div>
  );
}

const ChartTooltip = Tooltip;

export { ChartContainer, ChartTooltip, ChartTooltipContent };
export type { ChartConfig };

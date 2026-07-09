"use client";

import {
  Area,
  AreaChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { DashboardStats } from "@/lib/types";

const PIE_COLORS = [
  "hsl(217 92% 60%)",
  "hsl(244 84% 66%)",
  "hsl(280 80% 64%)",
  "hsl(190 90% 55%)",
  "hsl(330 80% 62%)",
];

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number; name?: string }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border glass-strong px-3 py-2 text-xs shadow-xl">
      {label && <div className="mb-0.5 font-medium text-foreground">{label}</div>}
      <div className="text-muted-foreground">
        <span className="font-semibold text-primary">{payload[0].value}</span>{" "}
        {payload[0].name || "proposals"}
      </div>
    </div>
  );
}

export function ActivityChart({ data }: { data: DashboardStats["activity"] }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <AreaChart data={data} margin={{ top: 10, right: 8, left: -22, bottom: 0 }}>
        <defs>
          <linearGradient id="activityFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(217 92% 60%)" stopOpacity={0.5} />
            <stop offset="100%" stopColor="hsl(217 92% 60%)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          tick={{ fill: "hsl(240 5% 55%)", fontSize: 12 }}
        />
        <YAxis
          allowDecimals={false}
          tickLine={false}
          axisLine={false}
          tick={{ fill: "hsl(240 5% 55%)", fontSize: 12 }}
          width={40}
        />
        <Tooltip
          content={<ChartTooltip />}
          cursor={{ stroke: "hsl(240 6% 30%)", strokeDasharray: 4 }}
        />
        <Area
          type="monotone"
          dataKey="count"
          stroke="hsl(217 92% 62%)"
          strokeWidth={2.5}
          fill="url(#activityFill)"
          dot={{ r: 3, fill: "hsl(217 92% 62%)", strokeWidth: 0 }}
          activeDot={{ r: 5 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function PlatformChart({ data }: { data: DashboardStats["platforms"] }) {
  if (!data.length) {
    return (
      <div className="flex h-[240px] items-center justify-center text-sm text-muted-foreground">
        No data yet
      </div>
    );
  }
  return (
    <ResponsiveContainer width="100%" height={240}>
      <PieChart>
        <Tooltip content={<ChartTooltip />} />
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius={58}
          outerRadius={88}
          paddingAngle={3}
          stroke="none"
        >
          {data.map((_, i) => (
            <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
}

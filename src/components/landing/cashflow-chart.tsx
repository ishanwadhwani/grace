"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { day: "Apr 1", actual: 42000, projected: null },
  { day: "Apr 15", actual: 58000, projected: null },
  { day: "May 1", actual: 47000, projected: null },
  { day: "May 15", actual: 63000, projected: null },
  { day: "Jun 1", actual: 71000, projected: 71000 },
  { day: "Jun 15", actual: null, projected: 64500 },
  { day: "Jul 1", actual: null, projected: 78000 },
  { day: "Jul 15", actual: null, projected: 69000 },
  { day: "Aug 1", actual: null, projected: 89500 },
];

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number; dataKey: string }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  const entry = payload[0];
  const isProjected = entry.dataKey === "projected";
  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 text-xs shadow-lg">
      <div className="font-medium text-popover-foreground">{label}</div>
      <div className="mt-0.5 flex items-center gap-1.5 text-muted-foreground">
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            isProjected ? "bg-chart-2" : "bg-primary"
          }`}
        />
        {isProjected ? "Projected" : "Actual"}: ₹{entry.value.toLocaleString("en-IN")}
      </div>
    </div>
  );
}

export function CashflowChart() {
  return (
    <div className="h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="actualFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.35} />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="projectedFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3} />
              <stop offset="100%" stopColor="hsl(var(--chart-2))" stopOpacity={0} />
            </linearGradient>
            <pattern
              id="projectedStripes"
              width="6"
              height="6"
              patternTransform="rotate(45)"
              patternUnits="userSpaceOnUse"
            >
              <rect width="6" height="6" fill="transparent" />
              <line x1="0" y="0" x2="0" y2="6" stroke="hsl(var(--chart-2))" strokeOpacity={0.5} strokeWidth={2} />
            </pattern>
          </defs>
          <CartesianGrid vertical={false} stroke="hsl(var(--border))" strokeOpacity={0.5} />
          <XAxis
            dataKey="day"
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
            axisLine={{ stroke: "hsl(var(--border))" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `₹${v / 1000}k`}
            width={44}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="actual"
            stroke="hsl(var(--primary))"
            strokeWidth={2.5}
            fill="url(#actualFill)"
            connectNulls={false}
            dot={false}
            activeDot={{ r: 4, fill: "hsl(var(--primary))" }}
          />
          <Area
            type="monotone"
            dataKey="projected"
            stroke="hsl(var(--chart-2))"
            strokeWidth={2.5}
            strokeDasharray="5 4"
            fill="url(#projectedStripes)"
            connectNulls
            dot={false}
            activeDot={{ r: 4, fill: "hsl(var(--chart-2))" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

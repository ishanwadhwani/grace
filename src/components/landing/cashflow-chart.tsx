"use client";

import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { day: "Mar", actual: 42000, projected: null, balance: 118000 },
  { day: "Apr", actual: 58000, projected: null, balance: 146000 },
  { day: "May", actual: 47000, projected: null, balance: 162000 },
  { day: "Jun", actual: 71000, projected: null, balance: 189000 },
  { day: "Jul", actual: null, projected: 64500, balance: 174000 },
  { day: "Aug", actual: null, projected: 78000, balance: 208000 },
  { day: "Sep", actual: null, projected: 69000, balance: 221000 },
  { day: "Oct", actual: null, projected: 89500, balance: 254000 },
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
  const bar = payload.find((p) => p.dataKey === "actual" || p.dataKey === "projected");
  if (!bar) return null;
  const isProjected = bar.dataKey === "projected";
  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 text-xs shadow-lg">
      <div className="font-display font-medium text-popover-foreground">{label}</div>
      <div className="mt-0.5 flex items-center gap-1.5 text-muted-foreground">
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            isProjected ? "bg-chart-2" : "bg-primary"
          }`}
        />
        {isProjected ? "Projected" : "Actual"}:{" "}
        <span className="tabular-nums">
          ₹{bar.value.toLocaleString("en-IN")}
        </span>
      </div>
    </div>
  );
}

export function CashflowChart() {
  return (
    <div className="h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }} barGap={4}>
          <defs>
            <pattern
              id="projectedStripes"
              width="6"
              height="6"
              patternTransform="rotate(45)"
              patternUnits="userSpaceOnUse"
            >
              <rect width="6" height="6" fill="hsl(var(--chart-2) / 0.18)" />
              <line x1="0" y="0" x2="0" y2="6" stroke="hsl(var(--chart-2))" strokeOpacity={0.6} strokeWidth={2} />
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
            yAxisId="bars"
            domain={[0, 100000]}
            ticks={[0, 25000, 50000, 75000, 100000]}
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `₹${v / 1000}k`}
            width={44}
          />
          <YAxis yAxisId="balance" domain={[0, 320000]} hide />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "hsl(var(--muted-foreground) / 0.06)" }} />
          <Bar
            yAxisId="bars"
            dataKey="actual"
            fill="hsl(var(--primary))"
            radius={[4, 4, 0, 0]}
            maxBarSize={28}
            isAnimationActive
            animationDuration={400}
            animationBegin={0}
          />
          <Bar
            yAxisId="bars"
            dataKey="projected"
            fill="url(#projectedStripes)"
            stroke="hsl(var(--chart-2))"
            strokeWidth={1}
            radius={[4, 4, 0, 0]}
            maxBarSize={28}
            isAnimationActive
            animationDuration={400}
            animationBegin={160}
          />
          <Line
            yAxisId="balance"
            type="monotone"
            dataKey="balance"
            stroke="hsl(var(--ink))"
            strokeWidth={2}
            strokeOpacity={0.55}
            strokeDasharray="3 3"
            dot={false}
            isAnimationActive
            animationDuration={500}
            animationBegin={300}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

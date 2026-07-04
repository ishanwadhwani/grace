"use client";

import {
  FileCheck2,
  LineChart,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/landing/reveal";

function inr(n: number) {
  return `₹${n.toLocaleString("en-IN")}`;
}

/* ---------- mini visuals, one per feature ---------- */

function ForecastVisual() {
  const bars = [
    { h: 34, kind: "actual" },
    { h: 48, kind: "actual" },
    { h: 42, kind: "actual" },
    { h: 60, kind: "actual" },
    { h: 52, kind: "projected" },
    { h: 70, kind: "projected" },
    { h: 64, kind: "projected" },
    { h: 84, kind: "projected" },
  ];
  return (
    <div className="flex h-full items-end gap-2 px-1">
      {bars.map((bar, i) => (
        <div
          key={i}
          className="flex-1 rounded-t-md"
          style={{
            height: `${bar.h}%`,
            background:
              bar.kind === "actual"
                ? "hsl(var(--primary))"
                : "repeating-linear-gradient(45deg, hsl(var(--chart-2)) 0px, hsl(var(--chart-2)) 3px, hsl(var(--chart-2) / 0.15) 3px, hsl(var(--chart-2) / 0.15) 6px)",
            opacity: bar.kind === "actual" ? 0.9 : 0.85,
          }}
        />
      ))}
    </div>
  );
}

function ReliabilityVisual() {
  const clients = [
    { name: "Nimbus Retail", score: "A+", pct: 96, tone: "paid", amount: 184000 },
    { name: "Orbit Traders", score: "B", pct: 74, tone: "pending", amount: 62500 },
    { name: "Kalyani Industries", score: "D", pct: 38, tone: "overdue", amount: 41200 },
  ];
  return (
    <div className="flex flex-col gap-3 px-1">
      {clients.map((c) => (
        <div key={c.name} className="flex items-center gap-3">
          <span
            className={cn(
              "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold",
              c.tone === "paid" && "bg-status-paid text-status-paid-foreground",
              c.tone === "pending" && "bg-status-pending text-status-pending-foreground",
              c.tone === "overdue" && "bg-status-overdue text-status-overdue-foreground"
            )}
          >
            {c.score}
          </span>
          <span className="w-28 truncate text-[12px] text-foreground">{c.name}</span>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
            <div
              className={cn(
                "h-full rounded-full",
                c.tone === "paid" && "bg-status-paid-foreground",
                c.tone === "pending" && "bg-status-pending-foreground",
                c.tone === "overdue" && "bg-status-overdue-foreground"
              )}
              style={{ width: `${c.pct}%` }}
            />
          </div>
          <span className="w-20 shrink-0 text-right text-[11px] tabular-nums text-muted-foreground">
            {inr(c.amount)}
          </span>
        </div>
      ))}
    </div>
  );
}

function InvoiceVisual() {
  return (
    <div className="flex h-full flex-col justify-between px-1 text-[11px]">
      <div className="flex items-center justify-between">
        <span className="font-medium tabular-nums text-foreground">INV-0847</span>
        <span className="rounded-full bg-status-paid px-2 py-0.5 text-[10px] font-medium text-status-paid-foreground">
          Paid
        </span>
      </div>
      <div className="mt-2 space-y-1 border-t border-dashed border-border pt-2 text-muted-foreground">
        <div className="flex justify-between">
          <span>Taxable value</span>
          <span className="tabular-nums">{inr(84000)}</span>
        </div>
        <div className="flex justify-between">
          <span>CGST + SGST (18%)</span>
          <span className="tabular-nums">{inr(15120)}</span>
        </div>
        <div className="flex justify-between font-medium text-foreground">
          <span>Total</span>
          <span className="tabular-nums">{inr(99120)}</span>
        </div>
      </div>
    </div>
  );
}

function LedgerVisual() {
  return (
    <div className="grid h-full grid-cols-2 gap-3 px-1 text-[11px]">
      <div>
        <div className="mb-1.5 font-medium text-muted-foreground">Receivable</div>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between rounded-md bg-status-overdue px-2 py-1">
            <span className="text-status-overdue-foreground">Aarav Textiles</span>
            <span className="tabular-nums text-status-overdue-foreground">{inr(42000)}</span>
          </div>
          <div className="flex items-center justify-between rounded-md bg-status-pending px-2 py-1">
            <span className="text-status-pending-foreground">Vantage Traders</span>
            <span className="tabular-nums text-status-pending-foreground">{inr(18000)}</span>
          </div>
        </div>
      </div>
      <div>
        <div className="mb-1.5 font-medium text-muted-foreground">Payable</div>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between rounded-md bg-muted px-2 py-1">
            <span className="text-muted-foreground">AWS India</span>
            <span className="tabular-nums text-muted-foreground">{inr(9400)}</span>
          </div>
          <div className="flex items-center justify-between rounded-md bg-muted px-2 py-1">
            <span className="text-muted-foreground">Office lease</span>
            <span className="tabular-nums text-muted-foreground">{inr(30000)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function TeamVisual() {
  const roles = [
    { i: "R", role: "Ravi Shah, Owner" },
    { i: "S", role: "Sana Kapoor, Accountant" },
    { i: "P", role: "Puneet Rao, Editor" },
    { i: "K", role: "Kavya Iyer, Viewer" },
  ];
  return (
    <div className="grid h-full grid-cols-2 gap-x-4 gap-y-2.5 px-1">
      {roles.map((r) => (
        <div key={r.i} className="flex items-center gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[10px] font-semibold text-primary">
            {r.i}
          </span>
          <span className="truncate text-[11px] text-muted-foreground">{r.role}</span>
        </div>
      ))}
    </div>
  );
}

function ReportsVisual() {
  const stats = [
    { label: "Revenue this quarter", value: inr(1240000) },
    { label: "GST payable", value: inr(184000) },
    { label: "Top vendor", value: "AWS India" },
    { label: "Overdue receivables", value: inr(103700) },
  ];
  return (
    <div className="grid h-full grid-cols-2 gap-3 px-1 sm:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col justify-center rounded-xl bg-muted/60 px-3 py-3">
          <span className="text-[10px] text-muted-foreground">{s.label}</span>
          <span className="mt-1 truncate font-display text-sm font-semibold tabular-nums text-foreground">
            {s.value}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ---------- feature data ---------- */

const features = [
  {
    icon: LineChart,
    title: "Cashflow forecasting",
    body: "See your cash position 30, 60, and 90 days out, including recurring bills, payroll, and GST.",
    tag: "Your edge",
    visual: ForecastVisual,
    span: "sm:col-span-2",
    tint: "bg-tint-blue/5",
    vignetteHeight: "h-48 sm:h-56",
  },
  {
    icon: ShieldCheck,
    title: "Client reliability scoring",
    body: "Know which clients actually pay on time, and which to chase first.",
    tag: "Distinctive",
    visual: ReliabilityVisual,
    span: "sm:col-span-2",
    tint: "bg-tint-teal/5",
    vignetteHeight: "h-32",
  },
  {
    icon: FileCheck2,
    title: "GST-compliant invoicing",
    body: "Proper GST invoices, HSN summaries, and output-vs-input GST, ready for your CA.",
    visual: InvoiceVisual,
    span: "sm:col-span-1",
    tint: "bg-tint-amber/5",
    vignetteHeight: "h-28",
  },
  {
    icon: Wallet,
    title: "Receivables and payables",
    body: "Who owes you, who you owe, and what's overdue, at a glance.",
    visual: LedgerVisual,
    span: "sm:col-span-1",
    tint: "bg-tint-blue/5",
    vignetteHeight: "h-28",
  },
  {
    icon: UsersRound,
    title: "Team roles and permissions",
    body: "Give your team the right access: accountant, editor, viewer.",
    visual: TeamVisual,
    span: "sm:col-span-2",
    tint: "bg-tint-teal/5",
    vignetteHeight: "h-24",
  },
  {
    icon: Sparkles,
    title: "Reports that mean something",
    body: "Business health, GST summary, vendor spending: the numbers that drive decisions.",
    visual: ReportsVisual,
    span: "sm:col-span-4",
    tint: "bg-tint-amber/5",
    vignetteHeight: "h-24",
  },
];

export function Features() {
  return (
    <section id="features" aria-label="Features" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-widest text-primary">
            Everything, in one place
          </span>
          <h2 className="mt-3 text-balance font-display text-3xl font-semibold tracking-[-0.02em] text-foreground sm:text-4xl">
            Built for the numbers that actually run your business
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-4">
          {features.map((f, i) => (
            <Reveal
              key={f.title}
              index={i % 3}
              className={cn(
                "flex cursor-default flex-col rounded-2xl border border-border p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/[0.06]",
                f.tint,
                f.span
              )}
            >
              <div className="flex items-start justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <f.icon className="h-5 w-5" strokeWidth={2} />
                </span>
                {f.tag && (
                  <span className="rounded-full bg-accent/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-accent">
                    {f.tag}
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-display text-lg font-semibold tracking-[-0.01em] text-foreground">
                {f.title}
              </h3>
              <p className="mt-1.5 text-sm leading-[1.6] text-muted-foreground">
                {f.body}
              </p>

              <div className={cn("mt-5 rounded-xl border border-border bg-background/70 p-3", f.vignetteHeight)}>
                <f.visual />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

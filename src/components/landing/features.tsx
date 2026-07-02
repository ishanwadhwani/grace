"use client";

import { motion } from "framer-motion";
import {
  FileCheck2,
  LineChart,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ---------- mini visuals, one per feature ---------- */

function ForecastVisual() {
  const bars = [40, 55, 48, 68, 60, 78, 72, 90];
  return (
    <div className="flex h-full items-end gap-1.5 px-1">
      {bars.map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-t-sm"
          style={{
            height: `${h}%`,
            background:
              i < 4
                ? "hsl(var(--primary))"
                : "repeating-linear-gradient(45deg, hsl(var(--chart-2)) 0px, hsl(var(--chart-2)) 3px, transparent 3px, transparent 6px)",
            opacity: i < 4 ? 0.85 : 0.7,
          }}
        />
      ))}
    </div>
  );
}

function ReliabilityVisual() {
  const clients = [
    { name: "Nimbus Retail", score: "A+", pct: 96, tone: "paid" },
    { name: "Orbit Traders", score: "B", pct: 74, tone: "pending" },
    { name: "Kestrel Co.", score: "D", pct: 38, tone: "overdue" },
  ];
  return (
    <div className="flex flex-col gap-2 px-1">
      {clients.map((c) => (
        <div key={c.name} className="flex items-center gap-2.5">
          <span
            className={cn(
              "flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[10px] font-bold",
              c.tone === "paid" && "bg-status-paid text-status-paid-foreground",
              c.tone === "pending" && "bg-status-pending text-status-pending-foreground",
              c.tone === "overdue" && "bg-status-overdue text-status-overdue-foreground"
            )}
          >
            {c.score}
          </span>
          <span className="w-20 truncate text-[11px] text-muted-foreground">{c.name}</span>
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
        </div>
      ))}
    </div>
  );
}

function InvoiceVisual() {
  return (
    <div className="flex h-full flex-col justify-between px-1 text-[11px]">
      <div className="flex items-center justify-between">
        <span className="font-mono font-medium">INV-0847</span>
        <span className="rounded-full bg-status-paid px-2 py-0.5 text-[10px] font-medium text-status-paid-foreground">
          Paid
        </span>
      </div>
      <div className="mt-2 space-y-1 border-t border-dashed border-border pt-2 text-muted-foreground">
        <div className="flex justify-between">
          <span>Taxable value</span>
          <span className="font-mono">₹84,000</span>
        </div>
        <div className="flex justify-between">
          <span>CGST + SGST (18%)</span>
          <span className="font-mono">₹15,120</span>
        </div>
        <div className="flex justify-between font-medium text-foreground">
          <span>Total</span>
          <span className="font-mono">₹99,120</span>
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
            <span className="font-mono text-status-overdue-foreground">₹42k</span>
          </div>
          <div className="flex items-center justify-between rounded-md bg-status-pending px-2 py-1">
            <span className="text-status-pending-foreground">Vantage Ltd</span>
            <span className="font-mono text-status-pending-foreground">₹18k</span>
          </div>
        </div>
      </div>
      <div>
        <div className="mb-1.5 font-medium text-muted-foreground">Payable</div>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between rounded-md bg-muted px-2 py-1">
            <span className="text-muted-foreground">AWS India</span>
            <span className="font-mono text-muted-foreground">₹9k</span>
          </div>
          <div className="flex items-center justify-between rounded-md bg-muted px-2 py-1">
            <span className="text-muted-foreground">Office lease</span>
            <span className="font-mono text-muted-foreground">₹30k</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function TeamVisual() {
  const roles = [
    { i: "R", role: "Owner" },
    { i: "S", role: "Accountant" },
    { i: "P", role: "Editor" },
    { i: "K", role: "Viewer" },
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-2 px-1">
      {roles.map((r) => (
        <div key={r.i} className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 text-[10px] font-semibold text-primary">
            {r.i}
          </span>
          <span className="text-[11px] text-muted-foreground">{r.role}</span>
        </div>
      ))}
    </div>
  );
}

function ReportsVisual() {
  const stats = [
    { label: "Revenue", value: "₹12.4L", tone: "up" },
    { label: "GST payable", value: "₹1.8L", tone: "flat" },
    { label: "Top vendor", value: "AWS", tone: "flat" },
  ];
  return (
    <div className="grid h-full grid-cols-3 gap-2 px-1">
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col justify-center rounded-lg bg-muted px-2 py-2">
          <span className="text-[10px] text-muted-foreground">{s.label}</span>
          <span className="mt-0.5 font-mono text-xs font-semibold">{s.value}</span>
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
    body: "See your cash position 30/60/90 days out, including recurring bills, payroll, and GST.",
    tag: "Your edge",
    visual: ForecastVisual,
    span: "sm:col-span-3",
  },
  {
    icon: ShieldCheck,
    title: "Client reliability scoring",
    body: "Know which clients actually pay on time, and which to chase first.",
    tag: "Distinctive",
    visual: ReliabilityVisual,
    span: "sm:col-span-3",
  },
  {
    icon: FileCheck2,
    title: "GST-compliant invoicing",
    body: "Proper GST invoices, HSN summaries, and output-vs-input GST — ready for your CA.",
    visual: InvoiceVisual,
    span: "sm:col-span-2",
  },
  {
    icon: Wallet,
    title: "Receivables & payables tracking",
    body: "Who owes you, who you owe, and what's overdue — at a glance.",
    visual: LedgerVisual,
    span: "sm:col-span-2",
  },
  {
    icon: UsersRound,
    title: "Team roles & permissions",
    body: "Give your team the right access — accountant, editor, viewer.",
    visual: TeamVisual,
    span: "sm:col-span-2",
  },
  {
    icon: Sparkles,
    title: "Reports that mean something",
    body: "Business health, GST summary, vendor spending — the numbers that drive decisions.",
    visual: ReportsVisual,
    span: "sm:col-span-6",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-medium uppercase tracking-widest text-primary">
            Everything, in one place
          </span>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Built for the numbers that actually run your business
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className={cn(
                "group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-lg hover:shadow-black/[0.04]",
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

              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {f.body}
              </p>

              <div className="mt-5 h-28 rounded-xl border border-border bg-background/60 p-3">
                <f.visual />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

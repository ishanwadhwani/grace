"use client";

import type { ComponentType } from "react";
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
import { ScreenshotFrame } from "@/components/landing/screenshot-frame";

function inr(n: number) {
  return `₹${n.toLocaleString("en-IN")}`;
}

/* ---------- recreated vignettes for cells without a screenshot ---------- */

function ReliabilityVisual() {
  const clients = [
    { name: "Nimbus Retail", score: "A+", pct: 96, tone: "paid", amount: 184000 },
    { name: "Orbit Traders", score: "B", pct: 74, tone: "pending", amount: 62500 },
    { name: "Kalyani Industries", score: "D", pct: 38, tone: "overdue", amount: 41200 },
  ];
  return (
    <div className="flex flex-col justify-center gap-3 px-1">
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
          <span className="w-24 truncate text-[12px] text-foreground sm:w-28">{c.name}</span>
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
          <span className="hidden w-20 shrink-0 text-right text-[11px] tabular-nums text-muted-foreground sm:block">
            {inr(c.amount)}
          </span>
        </div>
      ))}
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
    <div className="grid h-full grid-cols-1 content-center gap-2.5 px-1 sm:grid-cols-2 sm:gap-x-4">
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

type Shot = { src: string; alt: string; width: number; height: number };

type Feature = {
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  body: string;
  tag?: string;
  span: string;
  tint: string;
  shot?: Shot;
  visual?: ComponentType;
  visualHeight?: string;
};

const features: Feature[] = [
  {
    icon: LineChart,
    title: "Cashflow forecasting",
    body: "See your cash position 30, 60, and 90 days out, including recurring bills, payroll, and GST.",
    tag: "Your edge",
    span: "sm:col-span-2",
    tint: "bg-tint-blue/5",
    shot: {
      src: "/screenshots/cashflow.png",
      alt: "Cashflow forecast chart projecting cash position over the next 90 days",
      width: 1607,
      height: 702,
    },
  },
  {
    icon: ShieldCheck,
    title: "Client reliability scoring",
    body: "Know which clients actually pay on time, and which to chase first.",
    tag: "Distinctive",
    span: "sm:col-span-2",
    tint: "bg-tint-teal/5",
    visual: ReliabilityVisual,
    visualHeight: "min-h-36",
  },
  {
    icon: FileCheck2,
    title: "GST-compliant invoicing",
    body: "Proper GST invoices, HSN summaries, and output vs input GST, ready for your CA.",
    span: "sm:col-span-2",
    tint: "bg-tint-amber/5",
    shot: {
      src: "/screenshots/gst-report.png",
      alt: "GST summary report showing output and input GST breakdown by tax rate",
      width: 1622,
      height: 676,
    },
  },
  {
    icon: Wallet,
    title: "Receivables and payables",
    body: "Who owes you, who you owe, and what is overdue, at a glance.",
    span: "sm:col-span-2",
    tint: "bg-tint-blue/5",
    shot: {
      src: "/screenshots/dashboard.png",
      alt: "Dashboard listing outstanding receivables and payables with due dates",
      width: 1592,
      height: 847,
    },
  },
  {
    icon: UsersRound,
    title: "Team roles and permissions",
    body: "Give your team the right access: accountant, editor, viewer.",
    span: "sm:col-span-2",
    tint: "bg-tint-teal/5",
    visual: TeamVisual,
    visualHeight: "min-h-28",
  },
  {
    icon: Sparkles,
    title: "Reports that mean something",
    body: "Business health, GST summary, vendor spending: the numbers that drive decisions.",
    span: "sm:col-span-2",
    tint: "bg-tint-amber/5",
    visual: ReportsVisual,
    visualHeight: "min-h-28",
  },
];

export function Features() {
  return (
    <section id="features" aria-label="Features" className="scroll-mt-16 py-24 sm:py-32">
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
          {features.map((f, i) => {
            const Visual = f.visual;
            return (
              <Reveal
                key={f.title}
                index={i % 3}
                className={cn(
                  "flex cursor-default flex-col rounded-2xl border border-border p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/6",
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

                <div className="mt-5 flex flex-1 flex-col justify-end">
                  {f.shot ? (
                    <ScreenshotFrame
                      src={f.shot.src}
                      alt={f.shot.alt}
                      width={f.shot.width}
                      height={f.shot.height}
                      sizes="(max-width: 768px) 100vw, 44vw"
                    />
                  ) : (
                    Visual && (
                      <div
                        className={cn(
                          "flex flex-1 items-center rounded-xl border border-border bg-background/70 p-4",
                          f.visualHeight
                        )}
                      >
                        <div className="w-full">
                          <Visual />
                        </div>
                      </div>
                    )
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

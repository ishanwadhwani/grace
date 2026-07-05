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

type Feature = {
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  body: string;
  tag?: string;
  span: string;
  tint: string;
  shot: { src: string; alt: string; width: number; height: number };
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
    shot: {
      src: "/screenshots/client-relaibility.png",
      alt: "Client reliability scores ranking which customers pay on time",
      width: 1602,
      height: 427,
    },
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
    shot: {
      src: "/screenshots/team.png",
      alt: "Team members list with role labels for owner, accountant, editor, and viewer",
      width: 1176,
      height: 722,
    },
  },
  {
    icon: Sparkles,
    title: "Reports that mean something",
    body: "Business health, GST summary, vendor spending: the numbers that drive decisions.",
    span: "sm:col-span-2",
    tint: "bg-tint-amber/5",
    shot: {
      src: "/screenshots/business-health.png",
      alt: "Business health report summarising revenue, expenses, and key ratios",
      width: 1596,
      height: 802,
    },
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
          {features.map((f, i) => (
            <Reveal
              key={f.title}
              index={i % 3}
              className={cn(
                "flex flex-col rounded-2xl border border-border p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/6",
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

              <div className="mt-5 flex flex-1 flex-col justify-center">
                <ScreenshotFrame
                  src={f.shot.src}
                  alt={f.shot.alt}
                  width={f.shot.width}
                  height={f.shot.height}
                  sizes="(max-width: 768px) 100vw, 44vw"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

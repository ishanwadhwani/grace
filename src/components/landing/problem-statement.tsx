"use client";

import { AlertTriangle, FileSpreadsheet, TrendingDown } from "lucide-react";
import { Reveal } from "@/components/landing/reveal";

const pains = [
  {
    icon: TrendingDown,
    title: "Profitable on paper, tight on cash",
    body: "Your P&L looks fine. Your bank balance says otherwise. The gap between the two is where businesses quietly fail.",
    accent: "border-l-primary",
    chip: "bg-tint-blue/10 text-primary",
  },
  {
    icon: AlertTriangle,
    title: "You find out too late",
    body: "A client is paying late, but you only notice once they're already 30 days overdue and the damage is done.",
    accent: "border-l-tint-amber",
    chip: "bg-tint-amber/10 text-tint-amber",
  },
  {
    icon: FileSpreadsheet,
    title: "Receivables live in a spreadsheet",
    body: "Who owes what, who's chronically late, what's due this week: it's all scattered across tabs no one trusts.",
    accent: "border-l-accent",
    chip: "bg-tint-teal/10 text-accent",
  },
];

export function ProblemStatement() {
  return (
    <section aria-label="The problem" className="border-y border-border bg-card/40 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-display text-3xl font-semibold tracking-[-0.02em] text-foreground sm:text-4xl">
            Sound familiar?
          </h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-balance text-base leading-[1.6] text-muted-foreground sm:text-lg">
            You&apos;re not bad at business. You&apos;re just flying without
            instruments, reacting to cash problems instead of seeing them
            coming.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 sm:grid-cols-3">
          {pains.map((pain, i) => (
            <Reveal
              key={pain.title}
              index={i}
              className={`rounded-2xl border border-l-4 border-border bg-card p-6 ${pain.accent}`}
            >
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${pain.chip}`}>
                <pain.icon className="h-5 w-5" strokeWidth={2} />
              </span>
              <h3 className="mt-4 text-base font-semibold text-foreground">{pain.title}</h3>
              <p className="mt-2 text-sm leading-[1.6] text-muted-foreground">
                {pain.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

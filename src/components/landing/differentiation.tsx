"use client";

import { History, Radar } from "lucide-react";
import { Reveal } from "@/components/landing/reveal";

export function Differentiation() {
  return (
    <section id="why-us" aria-label="Why CashFlow Command" className="scroll-mt-16 bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <span className="text-xs font-medium uppercase tracking-widest text-primary">
            Why not Zoho, Refrens, or a spreadsheet
          </span>

          <h2 className="mx-auto mt-4 max-w-2xl text-balance font-display text-2xl font-semibold tracking-[-0.02em] text-ink-foreground sm:text-4xl">
            Most tools show you the past.
            <br />
            <span className="text-primary">CashFlow Command shows you what&apos;s coming.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-[56ch] text-balance text-base leading-[1.6] text-ink-foreground/60">
            Invoicing tools are great at recording what already happened. They
            won&apos;t tell you that you&apos;re going to be short on payroll
            in three weeks, or which client is quietly turning into a bad
            debt. That&apos;s the part we built for.
          </p>

          <div className="mx-auto mt-10 flex max-w-lg flex-col gap-3 sm:flex-row">
            <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-white/3 px-4 py-3 text-left opacity-60 grayscale">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-ink-foreground/70">
                <History className="h-4 w-4" />
              </span>
              <span className="text-sm text-ink-foreground/70">
                Other tools: what happened
              </span>
            </div>
            <div className="flex flex-1 items-center gap-3 rounded-xl border border-primary/40 bg-primary/12 px-4 py-3 text-left shadow-[0_0_32px_-8px_hsl(var(--primary)/0.5)]">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/25 text-primary">
                <Radar className="h-4 w-4" />
              </span>
              <span className="text-sm font-medium text-ink-foreground">
                CashFlow Command: what&apos;s next
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

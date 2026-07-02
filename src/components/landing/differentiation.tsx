"use client";

import { motion } from "framer-motion";
import { History, Radar } from "lucide-react";

export function Differentiation() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-border bg-card px-8 py-14 text-center sm:py-16"
        >
          <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-primary/5 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-accent/5 blur-3xl" />

          <span className="text-xs font-medium uppercase tracking-widest text-primary">
            Why not Zoho, Refrens, or a spreadsheet?
          </span>

          <h2 className="mx-auto mt-4 max-w-2xl text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
            Most tools show you the past.
            <br />
            <span className="text-primary">CashFlow Command shows you what&apos;s coming.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-balance text-muted-foreground">
            Invoicing tools are great at recording what already happened. They
            won&apos;t tell you that you&apos;re going to be short on payroll
            in three weeks, or which client is quietly turning into a bad
            debt. That&apos;s the part we built for.
          </p>

          <div className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
            <div className="flex flex-1 items-center gap-3 rounded-xl border border-border bg-background/60 px-4 py-3 text-left">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <History className="h-4 w-4" />
              </span>
              <span className="text-sm text-muted-foreground">
                Other tools: what happened
              </span>
            </div>
            <div className="flex flex-1 items-center gap-3 rounded-xl border border-primary/30 bg-primary/[0.06] px-4 py-3 text-left">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <Radar className="h-4 w-4" />
              </span>
              <span className="text-sm font-medium text-foreground">
                CashFlow Command: what&apos;s next
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

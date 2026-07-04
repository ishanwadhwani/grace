"use client";

import { useReducedMotion, motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { CashflowChart } from "@/components/landing/cashflow-chart";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-40"
        style={{
          backgroundImage: "radial-gradient(hsl(var(--border)) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse 55% 45% at 68% 20%, black 0%, transparent 65%)",
        }}
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-8">
        <div className="flex flex-col items-start text-left">
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-sm"
          >
            Built for teams who forecast, not just invoice
          </motion.div>

          <motion.h1
            initial={reduceMotion ? undefined : { opacity: 0, y: 14 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-balance font-display text-[clamp(2.5rem,5.5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-foreground"
          >
            Know who&apos;ll pay late, before it happens.
          </motion.h1>

          <motion.p
            initial={reduceMotion ? undefined : { opacity: 0, y: 10 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-6 max-w-[46ch] text-balance text-base leading-[1.6] text-muted-foreground sm:text-lg"
          >
            Cashflow forecasting, GST-compliant invoicing, and receivables
            tracking for small teams who can&apos;t afford surprises.
          </motion.p>

          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 10 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="https://app.cashflowcommand.com/signup"
              className={buttonVariants({ variant: "primary", size: "lg", className: "group" })}
            >
              Start free
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#how-it-works"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              See how it works
              <ChevronDown className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.p
            initial={reduceMotion ? undefined : { opacity: 0 }}
            animate={reduceMotion ? undefined : { opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-5 text-sm text-muted-foreground"
          >
            No card required. Set up in ten minutes.
          </motion.p>
        </div>

        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="relative rotate-[-1deg] overflow-hidden rounded-2xl border border-border bg-card shadow-[0_1px_0_rgba(255,255,255,0.6)_inset,0_24px_60px_-20px_rgba(11,18,32,0.25)] transition-transform duration-300 hover:rotate-0">
            <div className="flex items-center gap-1.5 border-b border-border bg-muted/40 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-tint-amber/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent/60" />
              <span className="ml-3 text-xs text-muted-foreground">
                app.cashflowcommand.com/forecast
              </span>
            </div>
            <div className="flex items-center justify-between px-5 pt-4">
              <span className="text-sm font-medium text-foreground">Cash position forecast</span>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Actual
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-chart-2" /> Projected
                </span>
              </div>
            </div>
            <div className="h-64 px-2 pb-4 pt-2 sm:h-72">
              <CashflowChart />
            </div>
          </div>

          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, scale: 0.9, y: 8 }}
            animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.9 }}
            className="absolute -bottom-8 -left-8 z-10 hidden rounded-xl border border-border bg-card px-4 py-3 shadow-[0_16px_40px_-12px_rgba(11,18,32,0.3)] sm:block"
          >
            <div className="text-[11px] font-medium text-muted-foreground">GST payment due</div>
            <div className="mt-0.5 flex items-baseline gap-1.5">
              <span className="font-display text-base font-semibold tabular-nums text-foreground">
                ₹74,804
              </span>
              <span className="text-xs text-muted-foreground">20 Jul</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

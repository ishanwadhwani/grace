"use client";

import { useReducedMotion, motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ScreenshotFrame } from "@/components/landing/screenshot-frame";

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

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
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
            className="text-balance font-display text-[clamp(2.5rem,5.5vw,4.25rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-foreground"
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
              href="#waitlist"
              className={buttonVariants({ variant: "primary", size: "lg", className: "group" })}
            >
              Join the waitlist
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
            Early access is rolling out to small teams first.
          </motion.p>
        </div>

        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <ScreenshotFrame
            src="/screenshots/cashflow.png"
            alt="CashFlow Command dashboard showing a 90-day cash position forecast with actual and projected bars"
            width={1607}
            height={702}
            chrome
            url="app.cashflowcommand.com/forecast"
            priority
            sizes="(max-width: 1024px) 100vw, 52vw"
            className="rotate-[-1deg] transition-transform duration-300 hover:rotate-0"
          />

          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, scale: 0.9, y: 8 }}
            animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.9 }}
            className="absolute -bottom-6 -left-5 z-10 hidden rounded-xl border border-border bg-card px-4 py-3 shadow-[0_16px_40px_-12px_rgba(11,18,32,0.3)] sm:block"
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

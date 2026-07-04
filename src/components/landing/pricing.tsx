"use client";

import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/landing/reveal";

export function Pricing() {
  return (
    <section id="pricing" aria-label="Early access" className="py-24 sm:py-32">
      <div className="mx-auto max-w-xl px-6">
        <Reveal className="rounded-3xl border border-border bg-card px-8 py-14 text-center shadow-sm sm:py-16">
          <span className="text-xs font-medium uppercase tracking-widest text-primary">
            Early access
          </span>
          <h2 className="mt-3 text-balance font-display text-3xl font-semibold tracking-[-0.02em] text-foreground sm:text-4xl">
            Free while we&apos;re in early access
          </h2>
          <p className="mx-auto mt-4 max-w-[46ch] text-balance text-base leading-[1.6] text-muted-foreground">
            Join the founders trying CashFlow Command before it&apos;s a
            finished product. Full access, on us, while we shape pricing
            around what early users actually need.
          </p>

          <a
            href="https://app.cashflowcommand.com/signup"
            className={buttonVariants({ variant: "primary", size: "lg", className: "group mt-8" })}
          >
            Start free, no card required
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>

          <p className="mt-4 text-xs text-muted-foreground">
            No credit card. No time limit.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

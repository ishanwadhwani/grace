"use client";

import { Reveal } from "@/components/landing/reveal";
import { WaitlistForm } from "@/components/landing/waitlist-form";

export function Pricing() {
  return (
    <section id="pricing" aria-label="Early access" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="text-xs font-medium uppercase tracking-widest text-primary">
            Early access
          </span>
          <h2 className="mt-3 text-balance font-display text-3xl font-semibold tracking-[-0.02em] text-foreground sm:text-4xl">
            Free while we&apos;re in early access
          </h2>
          <p className="mt-4 max-w-[46ch] text-balance text-base leading-[1.6] text-muted-foreground">
            Join the founders trying CashFlow Command before it is a finished
            product. Full access, on us, while we shape pricing around what
            early users actually need.
          </p>
          <ul className="mt-6 space-y-2.5 text-sm text-muted-foreground">
            <li className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              A personal onboarding email, not an automated blast.
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              Preferential pricing locked in for early users.
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              No credit card, no time limit.
            </li>
          </ul>
        </Reveal>

        <Reveal index={1}>
          <WaitlistForm />
        </Reveal>
      </div>
    </section>
  );
}

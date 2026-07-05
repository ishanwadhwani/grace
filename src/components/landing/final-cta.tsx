"use client";

import { Reveal } from "@/components/landing/reveal";
import { WaitlistForm } from "@/components/landing/waitlist-form";

export function FinalCta() {
  return (
    <section
      id="waitlist"
      aria-label="Join the waitlist"
      className="scroll-mt-20 bg-primary/6 py-24 sm:py-28"
    >
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <h2 className="text-balance font-display text-3xl font-semibold tracking-[-0.02em] text-foreground sm:text-4xl">
            Stop finding out about late payments after the fact.
          </h2>
          <p className="mt-4 max-w-[46ch] text-balance text-base leading-[1.6] text-muted-foreground">
            Join the waitlist and we will bring you on as we onboard teams,
            a few each week. It takes thirty seconds.
          </p>
        </Reveal>

        <Reveal index={1}>
          <WaitlistForm />
        </Reveal>
      </div>
    </section>
  );
}

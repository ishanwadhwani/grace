"use client";

import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/landing/reveal";

export function FinalCta() {
  return (
    <section aria-label="Get started" className="bg-primary/6 py-20 sm:py-24">
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 text-center">
        <h2 className="text-balance font-display text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
          Stop finding out about late payments after the fact.
        </h2>
        <a
          href="https://app.cashflowcommand.com/signup"
          className={buttonVariants({ variant: "primary", size: "lg", className: "group" })}
        >
          Start free
          <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
        </a>
      </Reveal>
    </section>
  );
}

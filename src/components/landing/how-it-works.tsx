"use client";

import { Building2, LineChart, UploadCloud } from "lucide-react";
import { Reveal } from "@/components/landing/reveal";

const steps = [
  {
    icon: Building2,
    title: "Set up your business in 2 minutes",
    body: "Add your GSTIN and business details. No lengthy onboarding, no sales call.",
  },
  {
    icon: UploadCloud,
    title: "Add clients and invoices",
    body: "Create them directly, or upload what you already have. We'll take it from there.",
  },
  {
    icon: LineChart,
    title: "See your cashflow forecast",
    body: "Your 90-day cash position, updated daily. Never get surprised again.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-label="How it works"
      className="scroll-mt-16 border-y border-border bg-card/40 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-widest text-primary">
            How it works
          </span>
          <h2 className="mt-3 text-balance font-display text-3xl font-semibold tracking-[-0.02em] text-foreground sm:text-4xl">
            Up and running before your coffee gets cold
          </h2>
        </Reveal>

        <div className="relative mt-16 grid gap-10 sm:grid-cols-3 sm:gap-6">
          <div
            className="absolute left-[16.5%] right-[16.5%] top-6 hidden border-t-2 border-dotted border-border sm:block"
            aria-hidden
          />
          {steps.map((step, i) => (
            <Reveal
              key={step.title}
              index={i}
              className="relative flex flex-col items-center text-center sm:items-start sm:text-left"
            >
              <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_8px_20px_-6px_hsl(var(--primary)/0.5)]">
                <step.icon className="h-5 w-5" strokeWidth={2} />
              </span>
              <span className="mt-4 text-xs font-semibold text-primary">
                Step {i + 1}
              </span>
              <h3 className="mt-1 font-display text-base font-semibold tracking-[-0.01em] text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-[1.6] text-muted-foreground">
                {step.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

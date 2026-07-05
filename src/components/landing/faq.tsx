"use client";

import { Plus } from "lucide-react";
import { Reveal } from "@/components/landing/reveal";

const faqs = [
  {
    q: "When do I get access?",
    a: "We onboard a handful of teams each week, in the order people join. You will get a personal email from us, not an automated blast.",
  },
  {
    q: "Is it free?",
    a: "Yes, it is free while we are in early access. Early users lock in preferential pricing when we introduce paid plans later.",
  },
  {
    q: "Who is this for?",
    a: "Small teams of 2 to 20 people who invoice multiple clients: agencies, studios, consultancies, and small SaaS businesses.",
  },
  {
    q: "What about my data?",
    a: "Your data is yours. It is hosted securely, never sold, and you can export it any time.",
  },
  {
    q: "Is this GST compliant?",
    a: "Invoices follow GST rules including place of supply, HSN codes, and output vs input GST reports. Your CA gets everything they need.",
  },
];

export function Faq() {
  return (
    <section id="faq" aria-label="Frequently asked questions" className="scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal className="text-center">
          <span className="text-xs font-medium uppercase tracking-widest text-primary">
            FAQ
          </span>
          <h2 className="mt-3 text-balance font-display text-3xl font-semibold tracking-[-0.02em] text-foreground sm:text-4xl">
            Questions people ask before joining
          </h2>
        </Reveal>

        <div className="mt-12 divide-y divide-border rounded-2xl border border-border bg-card">
          {faqs.map((faq, i) => (
            <Reveal key={faq.q} index={i}>
              <details className="group px-5 py-1 sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-base font-semibold text-ink">
                    {faq.q}
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-transform duration-200 group-open:rotate-45">
                    <Plus className="h-4 w-4" />
                  </span>
                </summary>
                <p className="pb-5 pr-10 text-sm leading-[1.6] text-muted-foreground">
                  {faq.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { Reveal } from "@/components/landing/reveal";
import { ScreenshotFrame } from "@/components/landing/screenshot-frame";

const shots = [
  {
    src: "/screenshots/invoice.png",
    alt: "GST-compliant invoice with line items, HSN codes, and tax breakdown",
    caption: "Send GST invoices your CA will not question.",
    width: 1595,
    height: 797,
  },
  {
    src: "/screenshots/dashboard.png",
    alt: "Overview dashboard with receivables, payables, and upcoming dues",
    caption: "One dashboard for who owes you and who you owe.",
    width: 1592,
    height: 847,
  },
  {
    src: "/screenshots/gst-report.png",
    alt: "GST summary report comparing output and input tax",
    caption: "Output vs input GST, ready at filing time.",
    width: 1622,
    height: 676,
  },
];

export function ProductTour() {
  return (
    <section aria-label="Product tour" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-widest text-primary">
            A look inside
          </span>
          <h2 className="mt-3 text-balance font-display text-3xl font-semibold tracking-[-0.02em] text-foreground sm:text-4xl">
            The whole picture, not just invoices
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {shots.map((shot, i) => (
            <Reveal key={shot.src} index={i} className="flex flex-col gap-4">
              <ScreenshotFrame
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
              <p className="px-1 text-sm leading-[1.6] text-muted-foreground">
                {shot.caption}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

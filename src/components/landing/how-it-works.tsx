"use client";

import { motion } from "framer-motion";
import { Building2, LineChart, UploadCloud } from "lucide-react";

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
    <section id="how-it-works" className="border-y border-border bg-secondary/[0.03] py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-medium uppercase tracking-widest text-primary">
            How it works
          </span>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Up and running before your coffee gets cold
          </h2>
        </motion.div>

        <div className="relative mt-16 grid gap-10 sm:grid-cols-3 sm:gap-6">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-border sm:block" />
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative flex flex-col items-center text-center sm:items-start sm:text-left"
            >
              <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background text-primary shadow-sm">
                <step.icon className="h-5 w-5" strokeWidth={2} />
              </span>
              <span className="mt-4 text-xs font-semibold text-primary">
                Step {i + 1}
              </span>
              <h3 className="mt-1 text-base font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

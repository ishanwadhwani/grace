"use client";

import { motion } from "framer-motion";
import { ArrowRight, CreditCard } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function Pricing() {
  return (
    <section id="pricing" className="py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-medium uppercase tracking-widest text-primary">
            Pricing
          </span>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Free while we&apos;re in early access
          </h2>
          <p className="mt-4 text-balance text-muted-foreground sm:text-lg">
            We&apos;re still shaping pricing around what early users actually
            need. Right now, that means full access, on us — no trial clock,
            no card required.
          </p>

          <a
            href="https://app.cashflowcommand.com/signup"
            className={buttonVariants({ variant: "primary", size: "lg", className: "group mt-8" })}
          >
            Start free — no card required
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <CreditCard className="h-3.5 w-3.5" />
            No credit card. No time limit. Ever.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="px-6 pb-24 sm:pb-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary to-primary/80 px-8 py-16 text-center sm:py-20"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "radial-gradient(white 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <h2 className="relative text-balance text-3xl font-semibold tracking-tight text-primary-foreground sm:text-4xl">
          Stop finding out about late payments after the fact.
        </h2>
        <p className="relative mx-auto mt-4 max-w-lg text-balance text-primary-foreground/85">
          Set up your first forecast in under ten minutes. No credit card required.
        </p>
        <a
          href="https://app.cashflowcommand.com/signup"
          className={buttonVariants({
            variant: "outline",
            size: "lg",
            className:
              "group relative mt-8 border-white/30 bg-white text-primary hover:bg-white/90",
          })}
        >
          Start free
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
      </motion.div>
    </section>
  );
}

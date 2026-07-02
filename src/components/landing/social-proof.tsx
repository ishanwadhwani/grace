"use client";

import { motion } from "framer-motion";
import { Rocket } from "lucide-react";

export function SocialProof() {
  return (
    <section className="pb-24 sm:pb-32">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border bg-secondary/[0.03] px-8 py-12 text-center"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Rocket className="h-5 w-5" strokeWidth={2} />
          </span>
          <p className="text-balance text-lg font-medium">
            Join the founders trying CashFlow Command in early access.
          </p>
          <p className="max-w-md text-balance text-sm text-muted-foreground">
            We&apos;re early — real stories from real teams will live here
            soon. Be one of the first.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

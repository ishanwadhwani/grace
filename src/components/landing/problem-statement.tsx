"use client";

import { motion } from "framer-motion";
import { AlertTriangle, FileSpreadsheet, TrendingDown } from "lucide-react";

const pains = [
  {
    icon: TrendingDown,
    title: "Profitable on paper, tight on cash",
    body: "Your P&L looks fine. Your bank balance says otherwise. The gap between the two is where businesses quietly fail.",
  },
  {
    icon: AlertTriangle,
    title: "You find out too late",
    body: "A client is paying late — but you only notice once they're already 30 days overdue and the damage is done.",
  },
  {
    icon: FileSpreadsheet,
    title: "Receivables live in a spreadsheet",
    body: "Who owes what, who's chronically late, what's due this week — it's all scattered across tabs no one trusts.",
  },
];

export function ProblemStatement() {
  return (
    <section className="relative border-y border-border bg-secondary/[0.03] py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Sound familiar?
          </h2>
          <p className="mt-4 text-balance text-muted-foreground sm:text-lg">
            You&apos;re not bad at business. You&apos;re just flying without
            instruments — reacting to cash problems instead of seeing them
            coming.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {pains.map((pain, i) => (
            <motion.div
              key={pain.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-2xl border border-border bg-card p-6 transition-colors hover:border-destructive/30"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
                <pain.icon className="h-5 w-5" strokeWidth={2} />
              </span>
              <h3 className="mt-4 text-base font-semibold">{pain.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {pain.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

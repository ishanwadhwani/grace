"use client";

import { useState } from "react";
import {
  BrainCircuit,
  ChevronDown,
  FileText,
  Globe,
  LineChart,
  MessageCircle,
  Receipt,
  ScanLine,
  Sparkles,
  UsersRound,
  Wallet,
  Wallet2,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/landing/reveal";

type Group = {
  icon: LucideIcon;
  title: string;
  summary: string;
  items: string[];
};

const groups: Group[] = [
  {
    icon: FileText,
    title: "Invoicing and GST",
    summary: "Proper GST invoices your CA will actually accept.",
    items: [
      "GST-compliant invoices with place of supply, HSN and SAC codes, and the correct IGST or CGST and SGST split",
      "Reverse charge handling for imports and foreign vendors",
      "Recurring invoices that generate themselves on schedule",
      "Professional PDF invoices with your branding and a UPI QR for instant payment",
      "Draft, send, and track invoice status end to end",
    ],
  },
  {
    icon: LineChart,
    title: "Cashflow and forecasting",
    summary: "See what is coming, not just what happened.",
    items: [
      "Forward cashflow forecast across 14, 30, 60, and 90 day windows",
      "Projected inflows and outflows including recurring bills, payroll, and GST",
      "Client reliability scoring based on how each client actually pays",
      "Overdue tracking so you know exactly who to chase first",
      "Running balance timeline so you spot a crunch before it hits",
    ],
  },
  {
    icon: Wallet,
    title: "Receivables and payables",
    summary: "Know who owes you and who you owe, at a glance.",
    items: [
      "Full client and vendor management",
      "Bill tracking with GST, including input tax credit",
      "Payment recording across cash, UPI, bank transfer, and card",
      "Recurring bills for predictable expenses",
    ],
  },
  {
    icon: Wallet2,
    title: "Expenses and payroll",
    summary: "Every rupee leaving the business, tracked.",
    items: [
      "Employee payroll with accurate mid-month joins, exits, and proration",
      "Other expenses by category, including recurring",
      "Everything flows into your cashflow and profit automatically",
    ],
  },
  {
    icon: Receipt,
    title: "Reports",
    summary: "The numbers that actually drive decisions.",
    items: [
      "Business health: profit and loss on both cash and accrual basis",
      "GST summary: output minus input, so you know what you owe",
      "HSN summary for GST filing",
      "Vendor spending breakdown",
      "Every report exportable to CSV for your CA",
    ],
  },
  {
    icon: UsersRound,
    title: "Team and control",
    summary: "The right access for the right people.",
    items: [
      "Role based access: owner, admin, editor, accountant, viewer",
      "Invite your team by email with a set role",
      "Manage multiple businesses from one login",
      "Recycle bin with soft delete, so a deleted invoice is never truly lost",
    ],
  },
  {
    icon: ScanLine,
    title: "Smart entry",
    summary: "Less typing, fewer errors.",
    items: [
      "Snap or upload a vendor bill and let it read the details for you to confirm",
      "Auto-filled fields you review before saving, never blind automation",
    ],
  },
];

const horizon = [
  { icon: MessageCircle, label: "Snap a bill straight from WhatsApp to log it" },
  { icon: Globe, label: "Invoicing for international clients" },
  { icon: BrainCircuit, label: "AI insights that read your numbers and tell you what to do" },
  { icon: Sparkles, label: "Deeper GST filing support" },
];

function AccordionRow({ group }: { group: Group }) {
  const [open, setOpen] = useState(false);
  const Icon = group.icon;

  return (
    <div className="px-5 sm:px-6">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-card"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Icon className="h-5 w-5" strokeWidth={2} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-display text-base font-semibold text-ink">
              {group.title}
            </span>
            <span className="mt-0.5 block truncate text-sm text-muted-foreground">
              {group.summary}
            </span>
          </span>
          <ChevronDown
            className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      </h3>

      <div
        className={`grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="space-y-2.5 pb-5 pl-14 pr-2">
            {group.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-[1.6] text-muted-foreground">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function FullCapabilities() {
  return (
    <section aria-label="Full capabilities" className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal className="text-center">
          <span className="text-xs font-medium uppercase tracking-widest text-primary">
            The full picture
          </span>
          <h2 className="mt-3 text-balance font-display text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
            Everything CashFlow Command does today
          </h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-balance text-base leading-[1.6] text-muted-foreground">
            The essentials are above. If you like detail, here is the whole
            toolkit.
          </p>
        </Reveal>

        <Reveal className="mt-12 divide-y divide-border rounded-2xl border border-border bg-card">
          {groups.map((group) => (
            <AccordionRow key={group.title} group={group} />
          ))}
        </Reveal>

        <Reveal className="mt-8 rounded-2xl border border-accent/20 bg-accent/5 p-8 sm:p-10">
          <span className="text-xs font-medium uppercase tracking-widest text-accent">
            On the horizon
          </span>
          <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
            Where we&apos;re heading
          </h3>
          <p className="mt-3 max-w-[56ch] text-sm leading-[1.6] text-muted-foreground">
            We build based on what real teams ask for. A few directions we are
            exploring:
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {horizon.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.label}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Icon className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <span className="text-sm text-foreground">{item.label}</span>
                </li>
              );
            })}
          </ul>

          <p className="mt-7 text-sm font-medium leading-[1.6] text-ink">
            Joining the waitlist? Tell us which of these matters most to you. We
            build what you need first.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

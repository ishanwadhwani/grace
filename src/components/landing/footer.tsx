import { Mail, Waves } from "lucide-react";

const links = [
  { href: "https://app.cashflowcommand.com/login", label: "Login" },
  { href: "mailto:hello@cashflowcommand.com", label: "Contact" },
  { href: "/privacy", label: "Privacy policy" },
];

export function Footer() {
  return (
    <footer className="bg-ink py-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-xs">
          <a href="#top" className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Waves className="h-4 w-4" strokeWidth={2.5} />
            </span>
            <span className="font-display text-sm font-semibold tracking-tight text-ink-foreground">
              CashFlow Command
            </span>
          </a>
          <p className="mt-3 text-sm leading-[1.6] text-ink-foreground/60">
            Cashflow forecasting and GST invoicing for small teams who
            can&apos;t afford surprises.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:items-end">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-foreground/60 sm:justify-end">
            {links.map((link) => (
              <a key={link.label} href={link.href} className="transition-colors duration-150 hover:text-ink-foreground">
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="mailto:hello@cashflowcommand.com"
            className="flex items-center gap-1.5 text-sm text-ink-foreground/60 transition-colors duration-150 hover:text-ink-foreground"
          >
            <Mail className="h-3.5 w-3.5" />
            hello@cashflowcommand.com
          </a>
        </div>
      </div>

      <p className="mx-auto mt-10 max-w-5xl px-6 text-xs text-ink-foreground/40">
        &copy; {new Date().getFullYear()} CashFlow Command. All rights reserved.
      </p>
    </footer>
  );
}

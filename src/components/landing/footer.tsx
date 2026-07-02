import { Mail, Waves } from "lucide-react";

const links = [
  { href: "https://app.cashflowcommand.com/login", label: "Login" },
  { href: "mailto:hello@cashflowcommand.com", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
];

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-xs">
          <a href="#top" className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Waves className="h-4 w-4" strokeWidth={2.5} />
            </span>
            <span className="text-sm font-semibold tracking-tight">CashFlow Command</span>
          </a>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Cashflow forecasting and GST invoicing for small teams who
            can&apos;t afford surprises.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:items-end">
          <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground sm:justify-end">
            {links.map((link) => (
              <a key={link.label} href={link.href} className="transition-colors hover:text-foreground">
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="mailto:hello@cashflowcommand.com"
            className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <Mail className="h-3.5 w-3.5" />
            hello@cashflowcommand.com
          </a>
        </div>
      </div>

      <p className="mx-auto mt-10 max-w-5xl px-6 text-xs text-muted-foreground">
        © {new Date().getFullYear()} CashFlow Command. All rights reserved.
      </p>
    </footer>
  );
}

import type { ComponentType } from "react";
import { BookOpen, Mail, Sparkles, Waves } from "lucide-react";

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#faq", label: "FAQ" },
];

// lucide-react dropped brand marks, so LinkedIn is a small inline glyph.
function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05c.53-1 1.83-2.06 3.77-2.06C21.4 8.58 22 11 22 14.1V21h-4v-6.11c0-1.46-.03-3.34-2.03-3.34-2.03 0-2.34 1.59-2.34 3.23V21h-4V9Z" />
    </svg>
  );
}

const builtBy: {
  href: string;
  label: string;
  display: string;
  icon: ComponentType<{ className?: string }>;
  external: boolean;
}[] = [
  {
    href: "https://www.linkedin.com/in/ishan-wadhwani/",
    label: "LinkedIn",
    display: "LinkedIn",
    icon: LinkedinIcon,
    external: true,
  },
  {
    href: "https://medium.com/@ishanwadhwani",
    label: "Medium",
    display: "Medium",
    icon: BookOpen,
    external: true,
  },
  {
    href: "mailto:workforishanwadhwani@gmail.com",
    label: "Email",
    display: "Email",
    icon: Mail,
    external: false,
  },
];

export function Footer() {
  return (
    <footer className="bg-ink py-14">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="max-w-xs lg:col-span-2">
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

        <nav aria-label="Footer" className="flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-ink-foreground/40">
            Links
          </span>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-ink-foreground/60 transition-colors duration-150 hover:text-ink-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
          <span className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-ink-foreground/40">
              Built by Ishan Wadhwani
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-accent/25 bg-accent/10 px-2 py-0.5 text-[10px] font-medium text-accent">
              <Sparkles className="h-3 w-3" />
              vibe coded
            </span>
          </span>
          {builtBy.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="flex items-center gap-2 text-sm text-ink-foreground/60 transition-colors duration-150 hover:text-ink-foreground"
            >
              <item.icon className="h-4 w-4" />
              {item.display}
            </a>
          ))}
        </div>
      </div>

      <p className="mx-auto mt-12 max-w-6xl px-6 text-xs text-ink-foreground/40">
        &copy; {new Date().getFullYear()} CashFlow Command. All rights reserved.
      </p>
    </footer>
  );
}

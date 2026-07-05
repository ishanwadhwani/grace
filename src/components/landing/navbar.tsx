"use client";

import { useEffect, useState } from "react";
import { Waves } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const links = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#why-us", label: "Why us" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-16 border-b transition-colors duration-200 ${
        scrolled
          ? "border-border bg-background/80 backdrop-blur-xl"
          : "border-transparent bg-background/0"
      }`}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <a href="#top" className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Waves className="h-4 w-4" strokeWidth={2.5} />
            </span>
            <span className="font-display text-[15px] font-semibold tracking-tight text-foreground">
              CashFlow Command
            </span>
          </a>

          <span className="hidden items-center gap-1.5 rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-medium text-ink sm:inline-flex">
            <span className="live-dot h-1.5 w-1.5 rounded-full bg-accent" />
            Onboarding teams weekly
          </span>
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm text-muted-foreground transition-colors duration-150 hover:bg-primary/5 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#waitlist"
          className={buttonVariants({ variant: "primary", size: "sm" })}
        >
          Join the waitlist
        </a>
      </div>
    </header>
  );
}

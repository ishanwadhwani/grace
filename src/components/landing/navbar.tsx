"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Waves } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const links = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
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
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <div
        className={`flex w-full max-w-5xl items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 ${
          scrolled
            ? "border-border bg-background/80 shadow-lg shadow-black/3 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Waves className="h-4.5 w-4.5" strokeWidth={2.5} />
          </span>
          <span className="text-[15px] font-semibold tracking-tight">
            CashFlow Command
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <a
            href="https://app.cashflowcommand.com/login"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            Login
          </a>
          <a
            href="https://app.cashflowcommand.com/signup"
            className={buttonVariants({ variant: "primary", size: "sm" })}
          >
            Get Started
          </a>
        </div>
      </div>
    </motion.header>
  );
}

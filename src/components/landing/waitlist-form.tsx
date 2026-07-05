"use client";

import { useId, useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const teamSizes = ["Just me", "2 to 5", "6 to 20", "20+"] as const;

type Status = "idle" | "submitting" | "success" | "error";

export function WaitlistForm({ className }: { className?: string }) {
  const uid = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);
    const payload = {
      email: String(formData.get("email") ?? "").trim(),
      name: String(formData.get("name") ?? "").trim(),
      company: String(formData.get("company") ?? "").trim(),
      teamSize: String(formData.get("teamSize") ?? ""),
      headache: String(formData.get("headache") ?? "").trim(),
    };

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setErrorMessage(
          data?.message ?? "Something went wrong, please try again."
        );
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setErrorMessage("Could not reach the server. Please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className={cn(
          "flex flex-col items-center gap-4 rounded-2xl border border-border bg-card px-6 py-10 text-center",
          className
        )}
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-accent">
          <Check className="h-6 w-6" strokeWidth={2.5} />
        </span>
        <div>
          <p className="font-display text-lg font-semibold text-foreground">
            You&apos;re on the list.
          </p>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-[1.6] text-muted-foreground">
            We onboard a few teams each week and we&apos;ll be in touch.
          </p>
        </div>
      </div>
    );
  }

  const inputClass =
    "h-11 w-full rounded-xl border border-input bg-card px-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors duration-150 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30";

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 text-left shadow-sm sm:p-6",
        className
      )}
      noValidate
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${uid}-email`} className="text-xs font-medium text-foreground">
          Work email <span className="text-destructive">*</span>
        </label>
        <input
          id={`${uid}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          className={inputClass}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${uid}-name`} className="text-xs font-medium text-foreground">
            Name
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${uid}-company`} className="text-xs font-medium text-foreground">
            Company
          </label>
          <input
            id={`${uid}-company`}
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Company name"
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${uid}-teamSize`} className="text-xs font-medium text-foreground">
          Team size
        </label>
        <select
          id={`${uid}-teamSize`}
          name="teamSize"
          defaultValue=""
          className={cn(inputClass, "appearance-none bg-[length:0]")}
        >
          <option value="" disabled>
            Select team size
          </option>
          {teamSizes.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${uid}-headache`} className="text-xs font-medium text-foreground">
          Your biggest cashflow headache right now?
        </label>
        <textarea
          id={`${uid}-headache`}
          name="headache"
          rows={2}
          placeholder="Optional, but it helps us build the right thing."
          className="w-full resize-none rounded-xl border border-input bg-card px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors duration-150 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-destructive">
          {errorMessage}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={status === "submitting"}
        className="group mt-1 w-full"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Joining
          </>
        ) : (
          <>
            Join the waitlist
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </>
        )}
      </Button>

      <p className="text-center text-xs text-muted-foreground">
        Early access is rolling out to small teams first.
      </p>
    </form>
  );
}

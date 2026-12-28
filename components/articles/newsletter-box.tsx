"use client";

import { useState } from "react";
import { MailOpen } from "lucide-react";

export function NewsletterBox() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || state === "busy") return;
    setState("busy");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "sidebar" }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <div className="rounded-lg border border-line bg-ink-900 p-5">
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-subtle">
        <MailOpen aria-hidden className="size-4 text-accent" /> The weekly dispatch
      </p>
      <p className="mt-2.5 text-sm leading-relaxed text-muted">
        One email a week: the best new reviews, the free tools worth switching to, and the subscriptions
        you can safely cancel. No spam, ever.
      </p>
      {state === "done" ? (
        <p className="mt-3 rounded-md border border-accent/30 bg-accent/5 px-3 py-2.5 text-sm font-semibold text-accent">
          You&apos;re in. First dispatch lands this week.
        </p>
      ) : (
        <form onSubmit={submit} className="mt-3 flex flex-col gap-2">
          <input
            type="email"
            required
            aria-label="Email address for the weekly newsletter"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="h-10 rounded-md border border-line-strong bg-ink-950/70 px-3 text-sm text-fg placeholder:text-subtle focus:border-accent/60 focus:outline-none"
          />
          <button
            type="submit"
            disabled={state === "busy"}
            className="h-10 rounded-md bg-accent text-sm font-bold text-white transition hover:bg-accent-strong disabled:opacity-60"
          >
            {state === "busy" ? "Subscribing..." : "Subscribe free"}
          </button>
          {state === "error" && <p className="text-xs text-rose-500">Something went wrong - try again.</p>}
        </form>
      )}
    </div>
  );
}

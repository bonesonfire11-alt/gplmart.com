"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatUSD } from "@/lib/store";

interface RazorpayInstance {
  open(): void;
  on(event: "payment.failed", cb: (r: { error?: { description?: string } }) => void): void;
}
declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

interface OrderResponse {
  orderId: string;
  amountPaise: number;
  currency: string;
  keyId: string;
  error?: string;
}

const SCRIPT = "https://checkout.razorpay.com/v1/checkout.js";

function loadScript(): Promise<boolean> {
  if (window.Razorpay) return Promise.resolve(true);
  return new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = SCRIPT;
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

const messages: Record<string, string> = {
  invalid_details: "Please check your name, email and phone number.",
  not_open: "Checkout is unavailable right now - please try again shortly.",
  rate_limited: "Too many attempts. Please wait a few minutes.",
  empty_cart: "Your cart is empty - add a product first.",
  unknown_item: "One of the items is no longer available.",
};

const fieldCls =
  "w-full rounded-lg border border-line-strong bg-ink-950/70 px-3.5 py-2.5 text-sm text-fg placeholder:text-subtle focus:border-accent/60 focus:outline-none";

export interface CheckoutLine {
  kind: "dp";
  slug: string;
  name: string;
  priceUsdCents: number;
  qty: number;
}

export function StoreCheckoutForm({ lines, totalUsdCents }: { lines: CheckoutLine[]; totalUsdCents: number }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  const summary = lines.map((l) => `${l.name}${l.qty > 1 ? ` ×${l.qty}` : ""}`).join(", ");

  async function start(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      if (!(await loadScript()) || !window.Razorpay) throw new Error("Could not load the payment window. Check your connection and retry.");
      const res = await fetch("/api/checkout/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, items: lines.map((l) => ({ kind: l.kind, slug: l.slug, qty: l.qty })) }),
      });
      const order = (await res.json()) as OrderResponse;
      if (!res.ok) throw new Error(messages[order.error ?? ""] ?? "Could not start the payment. Please try again.");

      const rzp = new window.Razorpay({
        key: order.keyId,
        order_id: order.orderId,
        amount: order.amountPaise,
        currency: order.currency,
        name: "GPLMart",
        description: summary.slice(0, 200),
        prefill: { name: form.name, email: form.email, contact: form.phone },
        theme: { color: "#1a73e8" },
        handler: async (r: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => {
          await fetch("/api/checkout/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(r),
          }).catch(() => undefined);
          router.push(`/payment/success?order=${encodeURIComponent(r.razorpay_order_id)}`);
        },
        modal: { ondismiss: () => setBusy(false) },
      });
      rzp.on("payment.failed", () => router.push(`/payment/failed?order=${encodeURIComponent(order.orderId)}`));
      rzp.open();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={start} className="grid gap-3.5">
      <div className="rounded-xl border border-line bg-ink-950/60 px-4 py-3">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-subtle">Order summary</p>
        <ul className="space-y-1.5">
          {lines.map((l) => (
            <li key={`${l.kind}:${l.slug}`} className="flex items-baseline justify-between gap-3 text-sm">
              <span className="min-w-0 truncate text-muted">
                {l.name}
                {l.qty > 1 && <span className="text-subtle"> ×{l.qty}</span>}
              </span>
              <span className="shrink-0 font-medium">{formatUSD(l.priceUsdCents * l.qty)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-2.5 flex items-center justify-between border-t border-line pt-2.5">
          <span className="font-medium">Total</span>
          <span className="font-display text-lg font-semibold text-accent">{formatUSD(totalUsdCents)}</span>
        </div>
        <p className="mt-2 text-xs text-subtle">Delivery: digital products unlock instantly after payment; account credentials are emailed.</p>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-muted">Full name</span>
          <input required className={fieldCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={80} autoComplete="name" placeholder="Your name" />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-muted">Phone</span>
          <input required type="tel" className={fieldCls} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} maxLength={20} autoComplete="tel" placeholder="98765 43210" />
        </label>
      </div>
      <label className="block">
        <span className="mb-1 block text-xs font-medium text-muted">Email</span>
        <input required type="email" className={fieldCls} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} maxLength={120} autoComplete="email" placeholder="you@example.com" />
      </label>

      <Button size="lg" className="mt-1 w-full" type="submit" disabled={busy}>
        <ShoppingCart aria-hidden className="size-4" /> {busy ? "Opening secure checkout…" : "Continue to secure payment"}
      </Button>
      <p className="text-center text-[0.7rem] text-subtle">
        UPI · cards · netbanking · wallets — powered by Razorpay. Prices are shown in USD; Razorpay displays the fixed INR equivalent before you confirm.
      </p>
      {error && (
        <p role="alert" className="rounded-lg border border-rose-400/30 bg-rose-400/10 p-3 text-sm text-rose-700">
          {error}
        </p>
      )}
    </form>
  );
}

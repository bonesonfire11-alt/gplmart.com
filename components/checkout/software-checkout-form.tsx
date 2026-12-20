"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";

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
  item?: string;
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
  unknown_item: "This product is no longer available.",
};

const fieldCls =
  "w-full rounded-lg border border-line-strong bg-ink-950/70 px-3.5 py-2.5 text-sm text-fg placeholder:text-subtle focus:border-accent/60 focus:outline-none";

export function SoftwareCheckoutForm({ slug, name, price }: { slug: string; name: string; price: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  async function start(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      if (!(await loadScript()) || !window.Razorpay) throw new Error("Could not load the payment window. Check your connection and retry.");
      const res = await fetch("/api/checkout/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, item: slug }),
      });
      const order = (await res.json()) as OrderResponse;
      if (!res.ok) throw new Error(messages[order.error ?? ""] ?? "Could not start the payment. Please try again.");

      const rzp = new window.Razorpay({
        key: order.keyId,
        order_id: order.orderId,
        amount: order.amountPaise,
        currency: order.currency,
        name: "GPLMart",
        description: name,
        prefill: { name: form.name, email: form.email, contact: form.phone },
        theme: { color: "#c8f542" },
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
      <div className="grid gap-3.5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-muted">Full name</span>
          <input required className={fieldCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={80} autoComplete="name" placeholder="Your name" />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-muted">Phone / WhatsApp</span>
          <input required type="tel" className={fieldCls} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} maxLength={20} autoComplete="tel" placeholder="98765 43210" />
        </label>
      </div>
      <label className="block">
        <span className="mb-1 block text-xs font-medium text-muted">Email</span>
        <input required type="email" className={fieldCls} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} maxLength={120} autoComplete="email" placeholder="you@example.com" />
      </label>
      <div className="rounded-xl border border-line bg-ink-950/60 px-4 py-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted">{name}</span>
          <span className="font-semibold">{price}</span>
        </div>
        <div className="mt-2 flex items-center justify-between border-t border-line pt-2 text-sm">
          <span className="text-muted">Delivery</span>
          <span className="text-subtle">WhatsApp + email</span>
        </div>
        <div className="mt-2 flex items-center justify-between border-t border-line pt-2">
          <span className="font-medium">Total</span>
          <span className="font-display text-lg font-semibold text-accent">{price}</span>
        </div>
      </div>
      <Button size="lg" className="mt-1 w-full" type="submit" disabled={busy}>
        <KeyRound aria-hidden className="size-4" /> {busy ? "Opening secure checkout…" : `Pay ${price} securely`}
      </Button>
      <p className="text-center text-[0.7rem] text-subtle">
        UPI · cards · netbanking · wallets — powered by Razorpay
      </p>
      {error && (
        <p role="alert" className="rounded-lg border border-rose-400/30 bg-rose-400/10 p-3 text-sm text-rose-100">
          {error}
        </p>
      )}
    </form>
  );
}

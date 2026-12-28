"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Check, CreditCard, ShieldCheck, Smartphone, Wallet } from "lucide-react";
import { StoreCheckoutForm, type CheckoutLine } from "./store-checkout-form";
import { useCart } from "@/components/cart/cart-provider";
import { getStoreItem } from "@/lib/store";

function CheckoutLoading() {
  return (
    <div className="w-full max-w-lg rounded-2xl border border-line-strong bg-ink-900/70 p-5 shadow-card sm:p-8">
      <h1 className="font-display text-3xl font-semibold">Checkout</h1>
      <p className="mt-2 text-sm text-muted">Loading checkout…</p>
    </div>
  );
}

function CheckoutInner({ open, testMode }: { open: boolean; testMode: boolean }) {
  const { lines, hydrated, clear, add } = useCart();
  const params = useSearchParams();
  const [paramHandled, setParamHandled] = useState(false);

  // Deep links: /checkout?product=<dp-slug> (gated downloads).
  useEffect(() => {
    if (paramHandled || !hydrated) return;
    const id = requestAnimationFrame(() => {
      const dp = params.get("product");
      if (dp) {
        const item = getStoreItem("dp", dp.slice(0, 120));
        if (item) {
          clear();
          add("dp", item.slug);
        }
      }
      setParamHandled(true);
    });
    return () => cancelAnimationFrame(id);
  }, [paramHandled, hydrated, params, clear, add]);

  const checkoutLines = useMemo<CheckoutLine[]>(
    () =>
      lines.flatMap((l) =>
        l.item
          ? [{ kind: l.kind, slug: l.slug, name: l.item.name, priceUsdCents: l.item.priceUsdCents, qty: l.qty }]
          : [],
      ),
    [lines],
  );
  const totalUsdCents = checkoutLines.reduce((s, l) => s + l.priceUsdCents * l.qty, 0);

  if (!hydrated || (!paramHandled && params.get("product"))) {
    return <CheckoutLoading />;
  }

  if (checkoutLines.length === 0) {
    return (
      <div className="grid place-items-center rounded-2xl border border-dashed border-line-strong px-6 py-16 text-center">
        <h1 className="font-display text-xl font-semibold">Nothing to check out</h1>
        <p className="mt-2 max-w-sm text-sm text-muted">
          Your cart is empty. Browse the store to add digital products.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/products" className="inline-flex h-10 items-center rounded-xl bg-accent px-4 text-sm font-medium text-white">
            Browse products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-lg rounded-2xl border border-line-strong bg-ink-900/70 p-5 shadow-card sm:p-8">
      <h1 className="font-display text-3xl font-semibold">Checkout</h1>
      <p className="mt-2 text-sm text-muted">
        One payment for {checkoutLines.length} item{checkoutLines.length === 1 ? "" : "s"} - no account needed.
      </p>

      <div className="mt-6">
        {!open ? (
          <p className="rounded-lg border border-line bg-ink-950/60 p-3 text-sm text-muted">
            Checkout is unavailable at the moment - please check back shortly.
          </p>
        ) : (
          <>
            {testMode && (
              <p className="mb-4 rounded-lg border border-line bg-ink-950/60 p-3 text-sm text-muted">
                Razorpay <strong className="text-fg">test mode</strong>: no real money is charged.
              </p>
            )}
            <StoreCheckoutForm lines={checkoutLines} totalUsdCents={totalUsdCents} />
          </>
        )}
      </div>

      <div className="mt-5 rounded-xl border border-mint/30 bg-mint/10 p-4">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <ShieldCheck aria-hidden className="size-4 text-mint" /> Secure checkout
        </p>
        <p className="mt-1 text-xs text-muted">
          Digital products unlock instantly after payment, and account credentials are emailed. Questions?{" "}
          <Link href="/contact" className="font-medium text-accent hover:underline">
            Contact us
          </Link>{" "}
          before paying.
        </p>
      </div>

      {open && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5" aria-label="Payment methods">
          {[
            { label: "UPI", icon: Smartphone },
            { label: "Cards", icon: CreditCard },
            { label: "Net banking", icon: Wallet },
            { label: "Wallets", icon: Wallet },
          ].map(({ label, icon: Icon }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-ink-800 px-2.5 py-1 text-[0.68rem] font-semibold text-muted"
            >
              <Icon aria-hidden className="size-3.5 text-mint" />
              {label}
            </span>
          ))}
        </div>
      )}

      <ul className="mt-4 space-y-1.5 text-xs text-subtle">
        {[
          "Payment handled by Razorpay - card details never touch this site",
          "Prices are confirmed server-side before the payment window opens",
          "Instant delivery for digital products, with credentials sent by email",
        ].map((t) => (
          <li key={t} className="flex items-center gap-2">
            <Check aria-hidden className="size-3.5 text-mint" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CheckoutClient({ open, testMode }: { open: boolean; testMode: boolean }) {
  return (
    <Suspense fallback={<CheckoutLoading />}>
      <CheckoutInner open={open} testMode={testMode} />
    </Suspense>
  );
}

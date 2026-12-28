"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, ShoppingCart, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "./cart-provider";
import { formatUSD, getStoreItem, type CartKind } from "@/lib/store";

export function AddToCartButton({
  kind,
  slug,
  priceUsdCents,
  label,
  variant = "primary",
  size = "md",
  className = "",
}: {
  kind: CartKind;
  slug: string;
  priceUsdCents: number;
  label?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  className?: string;
}) {
  const { add } = useCart();
  const router = useRouter();
  const [prompt, setPrompt] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const item = getStoreItem(kind, slug);

  const showPrompt = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setPrompt(false), 8000);
    setPrompt(true);
  };
  const close = () => {
    if (timer.current) clearTimeout(timer.current);
    setPrompt(false);
  };

  return (
    <>
      <Button
        variant={variant}
        size={size}
        className={className}
        onClick={() => {
          add(kind, slug);
          showPrompt();
        }}
      >
        <ShoppingCart aria-hidden className="size-4" />
        {label ?? `Add to cart · ${formatUSD(priceUsdCents)}`}
      </Button>
      {prompt && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-[70] w-[min(92vw,22rem)] rounded-2xl border border-line-strong bg-ink-900 p-4 shadow-card"
        >
          <div className="flex items-start gap-3">
            {item && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.image} alt="" className="size-12 shrink-0 rounded-lg border border-line object-cover" />
            )}
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 text-sm font-semibold">
                <Check aria-hidden className="size-4 text-mint" /> Added to cart
              </p>
              <p className="mt-0.5 truncate text-xs text-muted">{item?.name ?? slug}</p>
            </div>
            <button
              aria-label="Dismiss"
              onClick={close}
              className="grid size-10 shrink-0 place-items-center rounded-md text-subtle transition hover:bg-ink-800 hover:text-fg"
            >
              <X aria-hidden className="size-4" />
            </button>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              onClick={close}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-line-strong text-sm font-medium text-muted transition hover:border-accent/50 hover:text-fg"
            >
              Continue shopping
            </button>
            <button
              onClick={() => router.push("/checkout")}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-accent text-sm font-semibold text-white transition hover:bg-accent-strong"
            >
              Checkout <ArrowRight aria-hidden className="size-3.5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function BuyNowButton({
  kind,
  slug,
  priceUsdCents,
  label,
  className = "",
}: {
  kind: CartKind;
  slug: string;
  priceUsdCents: number;
  label?: string;
  className?: string;
}) {
  const { add, clear } = useCart();
  const router = useRouter();
  return (
    <Button
      size="lg"
      className={`w-full ${className}`}
      onClick={() => {
        clear();
        add(kind, slug);
        router.push("/checkout");
      }}
    >
      <ShoppingCart aria-hidden className="size-4" />
      {label ?? `Buy now · ${formatUSD(priceUsdCents)}`}
    </Button>
  );
}

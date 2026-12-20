"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "./cart-provider";
import { formatINR, type CartKind } from "@/lib/store";

export function AddToCartButton({
  kind,
  slug,
  pricePaise,
  label,
  variant = "primary",
  size = "md",
  className = "",
}: {
  kind: CartKind;
  slug: string;
  pricePaise: number;
  label?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  className?: string;
}) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      onClick={() => {
        add(kind, slug);
        setAdded(true);
        setTimeout(() => setAdded(false), 1600);
      }}
    >
      {added ? <Check aria-hidden className="size-4" /> : <ShoppingCart aria-hidden className="size-4" />}
      {added ? "Added" : label ?? `Add to cart · ${formatINR(pricePaise)}`}
    </Button>
  );
}

export function BuyNowButton({
  kind,
  slug,
  pricePaise,
  label,
  className = "",
}: {
  kind: CartKind;
  slug: string;
  pricePaise: number;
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
      {label ?? `Buy now · ${formatINR(pricePaise)}`}
    </Button>
  );
}

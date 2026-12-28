"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { useCart } from "@/components/cart/cart-provider";
import { formatUSD } from "@/lib/store";

export default function CartPage() {
  const { lines, count, totalUsdCents, hydrated, setQty, remove, clear } = useCart();
  const router = useRouter();
  const valid = lines.filter((l) => l.item);

  return (
    <>
      <PageHeader
        title="Your cart"
        description={count > 0 ? `${count} item${count === 1 ? "" : "s"} ready for checkout` : "Add products to get started"}
        crumbs={[{ label: "Home", href: "/" }, { label: "Cart" }]}
      />
      <Container className="py-10">
        {!hydrated ? (
          <p className="py-16 text-center text-sm text-muted">Loading your cart…</p>
        ) : valid.length === 0 ? (
          <div className="grid place-items-center rounded-2xl border border-dashed border-line-strong px-6 py-16 text-center">
            <ShoppingCart aria-hidden className="size-10 text-subtle" />
            <h2 className="mt-4 font-display text-xl font-semibold">Your cart is empty</h2>
            <p className="mt-2 max-w-sm text-sm text-muted">
              Browse digital products - everything is priced per item, no subscriptions.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/products">Browse products</ButtonLink>
              <ButtonLink href="/products" variant="secondary">Digital products</ButtonLink>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
            <ul className="min-w-0 space-y-3">
              {lines.map((l) => {
                if (!l.item) return null;
                const it = l.item;
                return (
                  <li key={`${l.kind}:${l.slug}`} className="flex gap-3 rounded-2xl border border-line bg-ink-900/60 p-3 sm:gap-4 sm:p-4">
                    <Link href={it.href} aria-label={`View ${it.name}`} className="relative size-16 shrink-0 overflow-hidden rounded-xl border border-line bg-ink-950 sm:size-20">
                      <Image src={it.image} alt="" fill sizes="80px" className="object-cover" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <Link href={it.href} className="font-display text-base font-semibold hover:text-accent">
                            {it.name}
                          </Link>
                          <p className="mt-0.5 truncate text-xs text-subtle">{it.short}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => remove(l.kind, l.slug)}
                          aria-label={`Remove ${it.name}`}
                          className="grid size-10 shrink-0 place-items-center rounded-lg text-subtle transition hover:bg-ink-800 hover:text-rose-600"
                        >
                          <Trash2 aria-hidden className="size-4" />
                        </button>
                      </div>
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setQty(l.kind, l.slug, l.qty - 1)}
                            aria-label="Decrease quantity"
                            className="grid size-10 place-items-center rounded-lg border border-line bg-ink-950 text-muted transition hover:border-accent/50 hover:text-fg"
                          >
                            <Minus aria-hidden className="size-3.5" />
                          </button>
                          <span className="w-8 text-center font-mono text-sm">{l.qty}</span>
                          <button
                            type="button"
                            onClick={() => setQty(l.kind, l.slug, l.qty + 1)}
                            aria-label="Increase quantity"
                            className="grid size-10 place-items-center rounded-lg border border-line bg-ink-950 text-muted transition hover:border-accent/50 hover:text-fg"
                          >
                            <Plus aria-hidden className="size-3.5" />
                          </button>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge>Digital</Badge>
                          <span className="font-display text-base font-semibold">{formatUSD(it.priceUsdCents * l.qty)}</span>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <aside className="min-w-0 h-fit rounded-2xl border border-line-strong bg-ink-900 p-6 lg:sticky lg:top-24">
              <h2 className="font-display text-lg font-semibold">Order summary</h2>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex justify-between text-muted">
                  <dt>Subtotal ({count} item{count === 1 ? "" : "s"})</dt>
                  <dd>{formatUSD(totalUsdCents)}</dd>
                </div>
                <div className="flex justify-between text-muted">
                  <dt>Delivery</dt>
                  <dd>Instant - account downloads</dd>
                </div>
                <div className="flex justify-between border-t border-line pt-3">
                  <dt className="font-medium">Total</dt>
                  <dd className="font-display text-xl font-semibold text-accent">{formatUSD(totalUsdCents)}</dd>
                </div>
              </dl>
              <Button size="lg" className="mt-5 w-full" onClick={() => router.push("/checkout")}>
                Proceed to checkout <ArrowRight aria-hidden className="size-4" />
              </Button>
              <button
                type="button"
                onClick={clear}
                className="mx-auto mt-3 flex min-h-10 w-full items-center justify-center text-center text-xs text-subtle underline hover:text-muted"
              >
                Clear cart
              </button>
              <p className="mt-4 text-xs leading-relaxed text-subtle">
                Digital products unlock
                instantly in your account downloads.
              </p>
            </aside>
          </div>
        )}
      </Container>
    </>
  );
}

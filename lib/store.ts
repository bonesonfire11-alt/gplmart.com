import catalog from "@/products/catalog.json";

/**
 * Client-safe store catalog: unified lookup for the cart UI across GPLMart's
 * own digital products. Prices are USD cents and must be re-validated
 * server-side at order time (lib/payments/service.ts).
 */

export type CartKind = "dp";

export interface CartItem {
  kind: CartKind;
  slug: string;
  qty: number;
}

export interface StoreItem {
  kind: CartKind;
  slug: string;
  name: string;
  short: string;
  category: string;
  priceUsdCents: number;
  image: string;
  href: string;
}

interface CatalogProduct {
  slug: string;
  title: string;
  short?: string;
  description: string;
  category: string;
  priceUsdCents?: number;
}

const products = (catalog as { items: CatalogProduct[] }).items;

const dpMap = new Map(products.map((p) => [p.slug, p]));

export function cartKey(kind: CartKind, slug: string): string {
  return `${kind}:${slug}`;
}

export function getStoreItem(kind: CartKind, slug: string): StoreItem | undefined {
  const p = dpMap.get(slug);
  if (!p || !p.priceUsdCents) return undefined;
  return {
    kind,
    slug,
    name: p.title,
    short: p.short ?? p.description.slice(0, 90),
    category: p.category,
    priceUsdCents: p.priceUsdCents,
    image: (p as { image?: string }).image ?? `/img/products/${slug}.svg`,
    href: `/products/${slug}`,
  };
}

export function getStoreItems(lines: CartItem[]): (StoreItem & { qty: number })[] {
  const out: (StoreItem & { qty: number })[] = [];
  for (const line of lines) {
    const item = getStoreItem(line.kind, line.slug);
    if (item) out.push({ ...item, qty: Math.max(1, Math.min(10, line.qty || 1)) });
  }
  return out;
}

export function totalUsdCents(lines: CartItem[]): number {
  return getStoreItems(lines).reduce((acc, i) => acc + i.priceUsdCents * i.qty, 0);
}

export function formatUSD(cents: number): string {
  const dollars = cents / 100;
  return `$${dollars.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/** Re-price a client-submitted cart entirely server-side. Unknown/unpriced
 *  items are dropped; quantities are clamped. Returns the shape the order
 *  service expects. */
export function resolveCartItems(raw: unknown): { item: StoreItem; qty: number }[] {
  if (!Array.isArray(raw)) return [];
  const out: { item: StoreItem; qty: number }[] = [];
  for (const line of raw) {
    if (!line || typeof line !== "object") continue;
    const { kind, slug, qty } = line as { kind?: string; slug?: string; qty?: number };
    if (kind !== "dp" || typeof slug !== "string") continue;
    const item = getStoreItem("dp", slug);
    if (!item) continue;
    out.push({ item, qty: Math.min(Math.max(Math.floor(qty ?? 1), 1), 10) });
  }
  return out;
}

export const cartStorageKey = "gplmart_cart_v1";

export function cartTotalUsd(lines: CartItem[]): number {
  return totalUsdCents(lines);
}

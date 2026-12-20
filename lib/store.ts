import catalog from "@/products/catalog.json";
import { software } from "@/lib/software-data";

/**
 * Client-safe store catalog: unified lookup for cart UI across software
 * licenses and digital products. Prices are INR paise and must be re-validated
 * server-side at order time (lib/payments/service.ts).
 */

export type CartKind = "sw" | "dp";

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
  pricePaise: number;
  image: string;
  href: string;
}

interface CatalogProduct {
  slug: string;
  title: string;
  short?: string;
  description: string;
  category: string;
  pricePaise?: number;
}

const products = (catalog as { items: CatalogProduct[] }).items;

const dpMap = new Map(products.map((p) => [p.slug, p]));
const swMap = new Map(software.map((p) => [p.slug, p]));

export function cartKey(kind: CartKind, slug: string): string {
  return `${kind}:${slug}`;
}

export function getStoreItem(kind: CartKind, slug: string): StoreItem | undefined {
  if (kind === "sw") {
    const p = swMap.get(slug);
    if (!p) return undefined;
    return {
      kind,
      slug,
      name: p.name,
      short: p.tagline,
      category: p.category,
      pricePaise: p.pricePaise,
      image: `/img/products/${slug}.svg`,
      href: `/software/${slug}`,
    };
  }
  const p = dpMap.get(slug);
  if (!p?.pricePaise) return undefined;
  return {
    kind,
    slug,
    name: p.title,
    short: p.short ?? p.description.slice(0, 110),
    category: p.category,
    pricePaise: p.pricePaise,
    image: `/img/products/${slug}.svg`,
    href: `/products/${slug}`,
  };
}

/** Server-side: resolve a raw cart payload into priced items, dropping unknowns. */
export function resolveCartItems(raw: unknown): { item: StoreItem; qty: number }[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Map<string, { item: StoreItem; qty: number }>();
  for (const entry of raw.slice(0, 50)) {
    if (typeof entry !== "object" || entry === null) continue;
    const e = entry as Record<string, unknown>;
    const kind = e.kind === "sw" || e.kind === "dp" ? (e.kind as CartKind) : null;
    const slug = typeof e.slug === "string" ? e.slug.slice(0, 120) : "";
    if (!kind || !slug) continue;
    const item = getStoreItem(kind, slug);
    if (!item) continue;
    const key = cartKey(kind, slug);
    const qty = Math.min(Math.max(Number(e.qty) || 1, 1), 10);
    const prev = seen.get(key);
    if (prev) prev.qty = Math.min(prev.qty + qty, 10);
    else seen.set(key, { item, qty });
  }
  return [...seen.values()];
}

export function cartTotalPaise(items: { item: StoreItem; qty: number }[]): number {
  return items.reduce((sum, i) => sum + i.item.pricePaise * i.qty, 0);
}

export function formatINR(paise: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: paise % 100 ? 2 : 0,
  }).format(paise / 100);
}

export const cartStorageKey = "gplmart_cart_v1";

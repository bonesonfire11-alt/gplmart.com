import "server-only";
import fs from "node:fs";
import path from "node:path";
import catalog from "@/products/catalog.json";

export interface ProductItem {
  slug: string;
  title: string;
  description: string;
  /** One-line summary for cards. */
  short?: string;
  category: "html-template" | "php-script" | string;
  version: string;
  license: string;
  files: string[];
  /** Other catalog slugs whose files are included in this product's zip. */
  includes?: string[];
  /** Generated photographic cover path; falls back to the legacy SVG tile. */
  image?: string;
  /** Price in USD cents; 0/undefined = not sold individually. */
  priceUsdCents?: number;
  /** Special bundle kinds handled by custom download routes. */
  liquidBundle?: boolean;
  added: string;
}

export interface ProductCatalog {
  updated: string;
  notes: string[];
  items: ProductItem[];
}

export function getCatalog(): ProductCatalog {
  return catalog as ProductCatalog;
}

export function getProduct(slug: string): ProductItem | undefined {
  return getCatalog().items.find((i) => i.slug === slug);
}

export function productDir(slug: string): string {
  return path.join(process.cwd(), "products", "src", slug);
}

export function productFilePath(slug: string, rel: string): string | null {
  const dir = productDir(slug);
  const full = path.resolve(dir, rel);
  if (!full.startsWith(dir + path.sep) && full !== dir) return null;
  return fs.existsSync(full) ? full : null;
}

import "server-only";

/**
 * Software license catalog - per-product pricing in INR paise.
 * Orders reuse the orders table with plan = `sw_<slug>`; keys/accounts are
 * fulfilled manually (WhatsApp/email) until a supplier API is connected.
 */

import { software, softwareCategories, type SoftwareProduct } from "./software-data";

export { software, softwareCategories };
export type { SoftwareProduct };

export function getSoftware(slug: string): SoftwareProduct | undefined {
  return software.find((p) => p.slug === slug);
}

export function softwareByCategory(): { category: string; items: SoftwareProduct[] }[] {
  return softwareCategories
    .map((c) => ({ category: c, items: software.filter((p) => p.category === c) }))
    .filter((g) => g.items.length > 0);
}

export const softwarePlan = (slug: string) => `sw_${slug}`;
export const isSoftwarePlan = (plan: string) => plan.startsWith("sw_");

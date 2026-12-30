import { money, numberValue, text } from "../calculation-functions/helpers";
import type { ResultTable } from "../types";

/** Rounds up to whole packages, ignoring floating-point noise from unit conversion. */
export const wholeUnits = (quantity: number) => Math.max(0, Math.ceil(quantity - 1e-6));
export const withWaste = (quantity: number, wastePct: number) => quantity * (1 + wastePct / 100);
export const packagesNeeded = (quantity: number, packageSize: number) => (packageSize > 0 ? wholeUnits(quantity / packageSize) : 0);
export const weightKg = (volumeM3: number, densityKgM3: number) => volumeM3 * densityKgM3;

export interface Purchase {
  item: string;
  quantity: number;
  unit: string;
  unitPrice: number;
}

export const purchaseTotal = (purchases: Purchase[]) => purchases.reduce((total, p) => total + p.quantity * p.unitPrice, 0);

export function shoppingList(purchases: Purchase[]): ResultTable {
  return {
    caption: "Shopping list",
    columns: ["Material", "Quantity", "Unit", "Unit price", "Cost"],
    rows: purchases.map((p) => ({ label: p.item, values: [numberValue(p.quantity, 2), text(p.unit), money(p.unitPrice), money(p.quantity * p.unitPrice)] })),
  };
}

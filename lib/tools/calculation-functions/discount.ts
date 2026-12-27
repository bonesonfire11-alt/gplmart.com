import type { CalculationResult, ParsedInputValues } from "../types";
import { finiteNonNegative, finitePositive, invalid, money, num, optionalNum, percent } from "./helpers";

export function calculateDiscount(values: ParsedInputValues): CalculationResult {
  const mode = String(values.mode ?? "percent");
  const originalPrice = num(values, "originalPrice");
  const discountKey = mode === "fixed" ? "fixedDiscountValue" : "percentDiscountValue";
  const discountValue = num(values, discountKey);
  const quantity = num(values, "quantity");
  const taxRate = optionalNum(values, "taxRatePct");
  if (!finitePositive(originalPrice)) return invalid({ originalPrice: "Original price must be greater than zero." });
  if (!finiteNonNegative(discountValue)) return invalid({ [discountKey]: "Discount cannot be negative." });
  if (!finitePositive(quantity)) return invalid({ quantity: "Quantity must be greater than zero." });
  if (taxRate !== undefined && (!Number.isFinite(taxRate) || taxRate < 0 || taxRate >= 100)) return invalid({ taxRatePct: "Tax rate must be at least 0% and below 100%, or left blank." });
  const discountPerUnit = mode === "fixed" ? discountValue : originalPrice * (discountValue / 100);
  if (discountPerUnit > originalPrice) return invalid({ [discountKey]: "Discount cannot be greater than the original price." });

  const salePrice = originalPrice - discountPerUnit;
  const subtotal = salePrice * quantity;
  const savings = discountPerUnit * quantity;
  const tax = taxRate === undefined ? 0 : subtotal * (taxRate / 100);
  const total = subtotal + tax;
  const effectiveDiscount = (discountPerUnit / originalPrice) * 100;
  const rows = [10, 15, 20, 25].map((rate) => {
    const scenarioSale = originalPrice * (1 - rate / 100);
    return { label: `${rate}% off`, values: [money(scenarioSale), money((originalPrice - scenarioSale) * quantity), money(scenarioSale * quantity)] };
  });

  return {
    errors: {},
    results: [
      { label: "Sale price per unit", value: money(salePrice), primary: true },
      { label: "Total savings", value: money(savings), primary: true, tone: "positive" },
      { label: "Effective discount", value: percent(effectiveDiscount) },
      { label: "Subtotal before tax", value: money(subtotal) },
      ...(taxRate === undefined ? [] : [{ label: "Estimated tax", value: money(tax) }, { label: "Final total", value: money(total), primary: true }]),
    ],
    note: "Tax treatment for discounts varies by jurisdiction and by whether the discount is offered by the seller or a third party. The tax input is optional and user-entered.",
    table: { caption: "Percentage discount comparison", columns: ["Discount", "Price per unit", "Total savings", "Subtotal"], rows },
  };
}

import type { CalculationResult, ParsedInputValues } from "../types";
import { finitePositive, invalid, money, num, percent, validRate } from "./helpers";

export function calculateSalesTax(values: ParsedInputValues): CalculationResult {
  const mode = String(values.mode ?? "exclusive");
  const amount = num(values, "amount");
  const rate = num(values, "taxRatePct");
  if (!finitePositive(amount)) return invalid({ amount: "Amount must be greater than zero." });
  if (!validRate(rate)) return invalid({ taxRatePct: "Sales tax rate must be at least 0% and below 100%." });

  const taxFraction = rate / 100;
  const preTax = mode === "inclusive" ? amount / (1 + taxFraction) : amount;
  const tax = preTax * taxFraction;
  const total = preTax + tax;
  const effectiveShare = total === 0 ? null : (tax / total) * 100;
  const rows = [5, 7, 8.25, 10].map((scenarioRate) => {
    const scenarioFraction = scenarioRate / 100;
    const scenarioPreTax = mode === "inclusive" ? amount / (1 + scenarioFraction) : amount;
    const scenarioTax = scenarioPreTax * scenarioFraction;
    return { label: `${scenarioRate}% rate`, values: [money(scenarioTax), money(scenarioPreTax + scenarioTax)] };
  });

  return {
    errors: {},
    results: [
      { label: "Sales tax amount", value: money(tax), primary: true },
      { label: mode === "inclusive" ? "Pre-tax amount" : "Total including tax", value: money(mode === "inclusive" ? preTax : total), primary: true },
      { label: "Pre-tax amount", value: money(preTax) },
      { label: "Total including tax", value: money(total) },
      { label: "Tax share of total", value: percent(effectiveShare), help: "Tax divided by the tax-inclusive total. This is lower than the nominal tax rate." },
    ],
    note: "United States sales tax is set by states and often by local jurisdictions, special districts and product-specific rules. This calculator does not determine whether a sale is taxable or which jurisdiction applies; enter the combined rate for the relevant transaction.",
    table: { caption: "Tax at nearby rates", columns: ["Rate", "Tax", "Total"], rows },
  };
}

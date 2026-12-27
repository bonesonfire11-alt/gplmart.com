import type { CalculationResult, ParsedInputValues } from "../types";
import { finitePositive, invalid, money, num, percent, validRate } from "./helpers";

export function calculateVat(values: ParsedInputValues): CalculationResult {
  const mode = String(values.mode ?? "exclusive");
  const amount = num(values, "amount");
  const rate = num(values, "vatRatePct");
  if (!finitePositive(amount)) return invalid({ amount: "Amount must be greater than zero." });
  if (!validRate(rate)) return invalid({ vatRatePct: "VAT rate must be at least 0% and below 100%." });

  const fraction = rate / 100;
  const net = mode === "inclusive" ? amount / (1 + fraction) : amount;
  const vat = net * fraction;
  const gross = net + vat;
  const shareOfGross = gross === 0 ? null : (vat / gross) * 100;
  const rows = [5, 9, 19, 20, 25].map((scenarioRate) => {
    const scenarioFraction = scenarioRate / 100;
    const scenarioNet = mode === "inclusive" ? amount / (1 + scenarioFraction) : amount;
    const scenarioVat = scenarioNet * scenarioFraction;
    return { label: `${scenarioRate}% VAT`, values: [money(scenarioNet), money(scenarioVat), money(scenarioNet + scenarioVat)] };
  });

  return {
    errors: {},
    results: [
      { label: "VAT amount", value: money(vat), primary: true },
      { label: mode === "inclusive" ? "Net amount before VAT" : "Gross amount including VAT", value: money(mode === "inclusive" ? net : gross), primary: true },
      { label: "Net amount", value: money(net) },
      { label: "Gross amount", value: money(gross) },
      { label: "VAT share of gross", value: percent(shareOfGross), help: "The percentage of the tax-inclusive price represented by VAT." },
    ],
    note: "VAT is generally charged at multiple stages of production and distribution, with registered businesses often able to recover eligible input VAT. Rates, exemptions, reduced-rate categories and cross-border rules vary by country, so this calculator does not choose a rate or determine liability.",
    table: { caption: "VAT comparison at common rate examples", columns: ["Rate", "Net", "VAT", "Gross"], rows },
  };
}

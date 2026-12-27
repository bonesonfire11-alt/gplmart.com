import type { CalculationResult, ParsedInputValues } from "../types";
import { finitePositive, invalid, money, num, optionalNum, ratio, validRate } from "./helpers";

export function calculateCustomerLifetimeValue(values: ParsedInputValues): CalculationResult {
  const aov = num(values, "averageOrderValue");
  const frequency = num(values, "purchasesPerYear");
  const lifespan = num(values, "customerLifespanYears");
  const marginPct = num(values, "grossMarginPct");
  const serviceCost = optionalNum(values, "serviceCostPerCustomerYear") ?? 0;
  const cac = optionalNum(values, "cac");
  if (!finitePositive(aov)) return invalid({ averageOrderValue: "Average order value must be greater than zero." });
  if (!finitePositive(frequency)) return invalid({ purchasesPerYear: "Purchase frequency must be greater than zero." });
  if (!finitePositive(lifespan)) return invalid({ customerLifespanYears: "Customer lifespan must be greater than zero." });
  if (!validRate(marginPct, true) || marginPct === 0) return invalid({ grossMarginPct: "Gross margin must be greater than 0% and no more than 100%." });
  if (!Number.isFinite(serviceCost) || serviceCost < 0) return invalid({ serviceCostPerCustomerYear: "Service cost cannot be negative." });
  if (cac !== undefined && (!Number.isFinite(cac) || cac < 0)) return invalid({ cac: "CAC must be a valid non-negative amount or left blank." });

  const revenueLtv = aov * frequency * lifespan;
  const grossProfitBeforeService = revenueLtv * (marginPct / 100);
  const lifetimeServiceCost = serviceCost * lifespan;
  const profitLtv = grossProfitBeforeService - lifetimeServiceCost;
  const ltvCac = cac === undefined || cac === 0 ? null : profitLtv / cac;
  const targetMaxCac = profitLtv / 3;
  const rows = [25, 40, 55, 70].map((margin) => {
    const scenarioLtv = revenueLtv * (margin / 100) - lifetimeServiceCost;
    return { label: `${margin}% gross margin`, values: [money(scenarioLtv), cac === undefined || cac === 0 ? ratio(null) : ratio(scenarioLtv / cac)] };
  });

  return {
    errors: {},
    results: [
      { label: "Revenue lifetime value", value: money(revenueLtv), primary: true, help: "Order value multiplied by purchase frequency and lifespan before costs." },
      { label: "Gross-profit lifetime value", value: money(profitLtv), primary: true, tone: profitLtv >= 0 ? "positive" : "negative", help: "Revenue CLV multiplied by gross margin, minus entered service cost." },
      ...(ltvCac === null ? [] : [{ label: "LTV:CAC ratio", value: ratio(ltvCac), tone: ltvCac >= 3 ? "positive" as const : "negative" as const, help: "Gross-profit lifetime value divided by the entered acquisition cost." }]),
      { label: "Maximum CAC at a 3:1 target", value: money(targetMaxCac), help: "A heuristic planning ceiling, not a universal rule." },
      { label: "Lifetime service cost", value: money(lifetimeServiceCost) },
    ],
    note: "This simple CLV model does not discount future cash flow, model churn curves, cohort expansion, refunds or changing margins. Use it as a directional planning estimate rather than a valuation.",
    table: { caption: "Profit CLV by margin scenario", columns: ["Scenario", "Profit CLV", "LTV:CAC"], rows },
  };
}

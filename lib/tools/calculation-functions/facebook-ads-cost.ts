import type { CalculationResult, ParsedInputValues } from "../types";
import { finitePositive, invalid, money, num, numberValue, percent, validRate } from "./helpers";

export function calculateFacebookAdsCost(values: ParsedInputValues): CalculationResult {
  const budget = num(values, "budget");
  const cpm = num(values, "cpm");
  const ctrPct = num(values, "ctrPct");
  const conversionRatePct = num(values, "conversionRatePct");
  if (!finitePositive(budget)) return invalid({ budget: "Budget must be greater than zero." });
  if (!finitePositive(cpm)) return invalid({ cpm: "CPM must be greater than zero." });
  if (!validRate(ctrPct, true) || ctrPct === 0) return invalid({ ctrPct: "CTR must be greater than 0% and no more than 100%." });
  if (!validRate(conversionRatePct, true)) return invalid({ conversionRatePct: "Conversion rate must be at least 0% and no more than 100%." });

  const impressions = (budget / cpm) * 1000;
  const clicks = impressions * (ctrPct / 100);
  const cpc = budget / clicks;
  const conversions = clicks * (conversionRatePct / 100);
  const costPerResult = budget / conversions;
  const resultRate = (conversions / impressions) * 100;
  const rows = [8, 12, 16, 20].map((scenarioCpm) => {
    const scenarioImpressions = (budget / scenarioCpm) * 1000;
    const scenarioClicks = scenarioImpressions * (ctrPct / 100);
    const scenarioConversions = scenarioClicks * (conversionRatePct / 100);
    return { label: `CPM ${scenarioCpm}`, values: [numberValue(scenarioImpressions, 0), money(budget / scenarioClicks), money(budget / scenarioConversions)] };
  });

  return {
    errors: {},
    results: [
      { label: "Estimated cost per result", value: money(costPerResult), primary: true, help: "Budget divided by estimated conversions or campaign results." },
      { label: "Estimated clicks", value: numberValue(clicks, 0), primary: true },
      { label: "Estimated CPC", value: money(cpc), help: "Budget divided by estimated clicks." },
      { label: "Estimated impressions", value: numberValue(impressions, 0) },
      { label: "Estimated conversions", value: numberValue(conversions, 2) },
      { label: "Result rate", value: percent(resultRate, 4), help: "Estimated conversions divided by impressions." },
    ],
    note: "This is a forecasting model, not a Meta auction prediction. CPM, CTR, result definitions, attribution windows and conversion rates can change independently, so treat the output as a scenario rather than a promised cost.",
    table: { caption: "Cost sensitivity to CPM", columns: ["Scenario", "Impressions", "CPC", "Cost per result"], rows },
  };
}

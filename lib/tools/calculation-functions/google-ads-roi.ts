import type { CalculationResult, ParsedInputValues } from "../types";
import { finitePositive, invalid, money, num, numberValue, percent, ratio, validRate } from "./helpers";

export function calculateGoogleAdsRoi(values: ParsedInputValues): CalculationResult {
  const spend = num(values, "adSpend");
  const cpc = num(values, "averageCpc");
  const conversionRatePct = num(values, "conversionRatePct");
  const aov = num(values, "averageOrderValue");
  const marginPct = num(values, "grossMarginPct");
  if (!finitePositive(spend)) return invalid({ adSpend: "Ad spend must be greater than zero." });
  if (!finitePositive(cpc)) return invalid({ averageCpc: "Average CPC must be greater than zero." });
  if (!validRate(conversionRatePct, true)) return invalid({ conversionRatePct: "Conversion rate must be at least 0% and no more than 100%." });
  if (!finitePositive(aov)) return invalid({ averageOrderValue: "Average order value must be greater than zero." });
  if (!validRate(marginPct, true) || marginPct === 0) return invalid({ grossMarginPct: "Gross margin must be greater than 0% and no more than 100%." });

  const clicks = spend / cpc;
  const conversions = clicks * (conversionRatePct / 100);
  const revenue = conversions * aov;
  const grossProfit = revenue * (marginPct / 100);
  const profitAfterAds = grossProfit - spend;
  const roi = (profitAfterAds / spend) * 100;
  const roas = revenue / spend;
  const cpa = spend / conversions;
  const breakEvenRoas = 1 / (marginPct / 100);
  const rows = [2.5, 3.5, 4.5, 5.5].map((rate) => {
    const scenarioConversions = clicks * (rate / 100);
    const scenarioRevenue = scenarioConversions * aov;
    const scenarioProfit = scenarioRevenue * (marginPct / 100) - spend;
    return { label: `${rate}% conversion rate`, values: [numberValue(scenarioConversions, 1), money(scenarioRevenue), money(scenarioProfit), percent((scenarioProfit / spend) * 100)] };
  });

  return {
    errors: {},
    results: [
      { label: "Ad-spend ROI", value: percent(roi), primary: true, tone: roi >= 0 ? "positive" : "negative", help: "Profit after direct costs and ads divided by ad spend. This is not ROAS." },
      { label: "ROAS", value: ratio(roas), primary: true, help: "Attributed revenue divided by ad spend." },
      { label: "Profit after ad spend", value: money(profitAfterAds), tone: profitAfterAds >= 0 ? "positive" : "negative" },
      { label: "Estimated conversions", value: numberValue(conversions, 2) },
      { label: "Cost per conversion", value: money(cpa) },
      { label: "Break-even ROAS", value: ratio(breakEvenRoas), help: "The ROAS at which gross profit exactly equals ad spend." },
    ],
    note: "Use spend, CPC, conversion rate and conversion value from the same campaign, conversion action, attribution basis and reporting period. ROI uses gross margin; it does not include salaries, overhead or lifetime value unless those are reflected in the margin input.",
    table: { caption: "ROI sensitivity to conversion rate", columns: ["Scenario", "Conversions", "Revenue", "Profit after ads", "ROI"], rows },
    chart: {
      title: "Campaign value breakdown",
      bars: [
        { label: "Attributed revenue", value: revenue, display: money(revenue) },
        { label: "Gross profit", value: grossProfit, display: money(grossProfit) },
        { label: "Ad spend", value: spend, display: money(spend) },
        { label: "Profit after ads", value: profitAfterAds, display: money(profitAfterAds) },
      ],
    },
  };
}

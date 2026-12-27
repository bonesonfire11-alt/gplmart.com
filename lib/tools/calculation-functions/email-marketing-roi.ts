import type { CalculationResult, ParsedInputValues } from "../types";
import { finiteNonNegative, finitePositive, invalid, money, num, numberValue, percent, ratio, validRate } from "./helpers";

export function calculateEmailMarketingRoi(values: ParsedInputValues): CalculationResult {
  const subscribers = num(values, "subscribers");
  const sends = num(values, "sendsPerMonth");
  const openRate = num(values, "openRatePct");
  const clickRate = num(values, "clickRatePct");
  const conversionRate = num(values, "conversionRatePct");
  const aov = num(values, "averageOrderValue");
  const cost = num(values, "monthlyCost");
  const marginPct = num(values, "grossMarginPct");
  if (!finitePositive(subscribers)) return invalid({ subscribers: "Subscribers must be greater than zero." });
  if (!finitePositive(sends)) return invalid({ sendsPerMonth: "Sends per month must be greater than zero." });
  for (const [key, value, label] of [["openRatePct", openRate, "Open rate"], ["clickRatePct", clickRate, "Click rate"], ["conversionRatePct", conversionRate, "Conversion rate"]] as const) {
    if (!validRate(value, true) || value === 0) return invalid({ [key]: `${label} must be greater than 0% and no more than 100%.` });
  }
  if (!finitePositive(aov)) return invalid({ averageOrderValue: "Average order value must be greater than zero." });
  if (!finiteNonNegative(cost)) return invalid({ monthlyCost: "Monthly cost cannot be negative." });
  if (!validRate(marginPct, true) || marginPct === 0) return invalid({ grossMarginPct: "Gross margin must be greater than 0% and no more than 100%." });

  const emails = subscribers * sends;
  const opens = emails * (openRate / 100);
  const clicks = emails * (clickRate / 100);
  const orders = clicks * (conversionRate / 100);
  const revenue = orders * aov;
  const grossProfit = revenue * (marginPct / 100);
  const netProfit = grossProfit - cost;
  const roi = cost === 0 ? null : (netProfit / cost) * 100;
  const roas = cost === 0 ? null : revenue / cost;
  const revenuePerSubscriber = revenue / subscribers;
  const rows = [1.5, 3, 4.5, 6].map((rate) => {
    const scenarioOrders = emails * (rate / 100) * (conversionRate / 100);
    const scenarioRevenue = scenarioOrders * aov;
    const scenarioProfit = scenarioRevenue * (marginPct / 100) - cost;
    return { label: `${rate}% click rate`, values: [numberValue(scenarioOrders, 1), money(scenarioRevenue), money(scenarioProfit)] };
  });

  return {
    errors: {},
    results: [
      { label: "Email marketing ROI", value: percent(roi), primary: true, tone: (roi ?? 0) >= 0 ? "positive" : "negative", help: "Gross profit minus email cost, divided by email cost. This is not ROAS." },
      { label: "Monthly attributed revenue", value: money(revenue), primary: true },
      { label: "Net profit after email cost", value: money(netProfit), tone: netProfit >= 0 ? "positive" : "negative" },
      { label: "Revenue-to-cost ratio", value: ratio(roas), help: "Revenue divided by email cost. It does not subtract product cost." },
      { label: "Estimated orders", value: numberValue(orders, 2) },
      { label: "Revenue per subscriber", value: money(revenuePerSubscriber) },
      { label: "Estimated opens", value: numberValue(opens, 0) },
    ],
    note: "The click-rate input is treated as clicks divided by delivered emails, while the conversion rate is orders divided by clicks. Use a consistent attribution window and avoid counting the same order in multiple channels.",
    table: { caption: "ROI sensitivity to click rate", columns: ["Click rate", "Orders", "Revenue", "Profit after cost"], rows },
  };
}

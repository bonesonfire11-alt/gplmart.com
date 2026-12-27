import type { CalculationResult, ParsedInputValues } from "../types";
import { invalid, money, num, percent } from "./helpers";

export function calculateProfitMargin(values: ParsedInputValues): CalculationResult {
  const revenue = num(values, "revenue");
  const cost = num(values, "cost");
  if (!Number.isFinite(revenue) || revenue <= 0) return invalid({ revenue: "Revenue must be greater than zero because margin divides by revenue." });
  if (!Number.isFinite(cost) || cost < 0) return invalid({ cost: "Cost cannot be negative." });

  const profit = revenue - cost;
  const margin = (profit / revenue) * 100;
  const markup = cost === 0 ? null : (profit / cost) * 100;
  const costShare = (cost / revenue) * 100;

  return {
    errors: {},
    results: [
      { label: "Gross profit", value: money(profit), primary: true, tone: profit >= 0 ? "positive" : "negative", help: "Revenue minus cost." },
      { label: "Profit margin", value: percent(margin), primary: true, help: "Profit divided by revenue." },
      { label: "Markup", value: percent(markup), help: cost === 0 ? "Markup is undefined when cost is zero." : "Profit divided by cost." },
      { label: "Cost share of revenue", value: percent(costShare), help: "Cost divided by revenue." },
    ],
    note:
      cost === 0
        ? "Cost is zero, so the margin is 100% when revenue is positive, but markup cannot be expressed as a finite percentage."
        : profit < 0
          ? "This sale loses money. Margin and markup are both negative because the cost is higher than the revenue."
          : "Margin uses revenue as the denominator; markup uses cost. They are related, but they are not interchangeable.",
    table: {
      caption: "Profit margin breakdown",
      columns: ["Measure", "Amount"],
      rows: [
        { label: "Revenue", values: [money(revenue)] },
        { label: "Cost", values: [money(cost)] },
        { label: "Gross profit", values: [money(profit)] },
        { label: "Margin", values: [percent(margin)] },
        { label: "Markup", values: [percent(markup)] },
      ],
    },
    chart: {
      title: "Revenue composition",
      bars: [
        { label: "Cost", value: cost, display: money(cost) },
        { label: "Profit", value: profit, display: money(profit) },
        { label: "Revenue", value: revenue, display: money(revenue) },
      ],
    },
  };
}

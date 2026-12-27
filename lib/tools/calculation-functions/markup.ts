import type { CalculationResult, ParsedInputValues } from "../types";
import { invalid, money, num, percent } from "./helpers";

export function calculateMarkup(values: ParsedInputValues): CalculationResult {
  const mode = String(values.mode ?? "price");
  const cost = num(values, "cost");
  if (!Number.isFinite(cost) || cost <= 0) return invalid({ cost: "Cost must be greater than zero because markup divides by cost." });

  if (mode === "price") {
    const markupPct = num(values, "markupPct");
    if (!Number.isFinite(markupPct) || markupPct < 0) return invalid({ markupPct: "Markup cannot be negative in this mode. Use the reverse mode to analyze a discounted price." });
    const price = cost * (1 + markupPct / 100);
    const profit = price - cost;
    const margin = price === 0 ? null : (profit / price) * 100;
    return {
      errors: {},
      results: [
        { label: "Selling price", value: money(price), primary: true, help: "Cost plus the markup amount." },
        { label: "Gross profit per unit", value: money(profit), primary: true },
        { label: "Markup", value: percent(markupPct), help: "Profit divided by cost." },
        { label: "Equivalent profit margin", value: percent(margin), help: "Profit divided by selling price." },
      ],
      note: "A 50% markup is not a 50% margin. Because margin divides by the higher selling price, the equivalent margin is lower.",
      table: {
        caption: "Markup pricing breakdown",
        columns: ["Measure", "Amount"],
        rows: [
          { label: "Cost", values: [money(cost)] },
          { label: "Markup amount", values: [money(profit)] },
          { label: "Selling price", values: [money(price)] },
          { label: "Markup", values: [percent(markupPct)] },
          { label: "Margin", values: [percent(margin)] },
        ],
      },
    };
  }

  const price = num(values, "price");
  if (!Number.isFinite(price) || price < 0) return invalid({ price: "Selling price cannot be negative." });
  const profit = price - cost;
  const markupPct = (profit / cost) * 100;
  const margin = price === 0 ? null : (profit / price) * 100;
  return {
    errors: {},
    results: [
      { label: "Markup", value: percent(markupPct), primary: true, help: "Profit divided by cost." },
      { label: "Gross profit per unit", value: money(profit), primary: true, tone: profit >= 0 ? "positive" : "negative" },
      { label: "Equivalent profit margin", value: percent(margin), help: price === 0 ? "Margin is undefined at a zero selling price." : "Profit divided by selling price." },
      { label: "Selling price", value: money(price) },
    ],
    note:
      profit < 0
        ? "The selling price is below cost, so both markup and profit are negative."
        : "Markup answers “how much above cost?” Margin answers “what share of the final price is profit?”",
    table: {
      caption: "Cost, price and profit breakdown",
      columns: ["Measure", "Amount"],
      rows: [
        { label: "Cost", values: [money(cost)] },
        { label: "Selling price", values: [money(price)] },
        { label: "Gross profit", values: [money(profit)] },
        { label: "Markup", values: [percent(markupPct)] },
        { label: "Margin", values: [percent(margin)] },
      ],
    },
  };
}

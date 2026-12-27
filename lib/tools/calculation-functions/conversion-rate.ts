import type { CalculationResult, ParsedInputValues } from "../types";
import { finitePositive, invalid, numberValue, num, percent, validRate } from "./helpers";

export function calculateConversionRate(values: ParsedInputValues): CalculationResult {
  const mode = String(values.mode ?? "rate");
  const targetRate = num(values, "targetRatePct");

  if (mode === "conversions-needed") {
    const visitors = num(values, "visitors");
    if (!finitePositive(visitors)) return invalid({ visitors: "Visitors or sessions must be greater than zero." });
    if (!validRate(targetRate, true) || targetRate === 0) return invalid({ targetRatePct: "Target conversion rate must be greater than 0% and no more than 100%." });
    const needed = visitors * (targetRate / 100);
    return {
      errors: {},
      results: [
        { label: "Conversions needed", value: numberValue(needed, 2), primary: true, help: "Visitors multiplied by the target conversion rate." },
        { label: "Whole conversions target", value: numberValue(Math.ceil(needed), 0), primary: true },
        { label: "Target conversion rate", value: percent(targetRate) },
      ],
      note: "Use the same denominator your analytics or ad platform uses. Sessions, users and ad clicks are not interchangeable denominators.",
      table: { caption: "Conversions needed at nearby rates", columns: ["Target rate", "Conversions", "Whole target"], rows: [2, 3, 4, 5].map((rate) => ({ label: `${rate}%`, values: [numberValue(visitors * (rate / 100), 2), numberValue(Math.ceil(visitors * (rate / 100)), 0)] })) },
    };
  }

  if (mode === "visitors-needed") {
    const goal = num(values, "conversionGoal");
    if (!finitePositive(goal)) return invalid({ conversionGoal: "Conversion goal must be greater than zero." });
    if (!validRate(targetRate, true) || targetRate === 0) return invalid({ targetRatePct: "Expected conversion rate must be greater than 0% and no more than 100%." });
    const visitors = goal / (targetRate / 100);
    return {
      errors: {},
      results: [
        { label: "Visitors needed", value: numberValue(visitors, 0), primary: true, help: "Conversion goal divided by the expected conversion rate." },
        { label: "Conversion goal", value: numberValue(goal, 0) },
        { label: "Expected conversion rate", value: percent(targetRate) },
      ],
      note: "Traffic required is an average, not a guarantee. If the conversion rate fluctuates, required traffic changes inversely.",
      table: { caption: "Traffic needed at different conversion rates", columns: ["Conversion rate", "Visitors needed"], rows: [2, 3, 4, 5].map((rate) => ({ label: `${rate}%`, values: [numberValue(goal / (rate / 100), 0)] })) },
    };
  }

  const conversions = num(values, "conversions");
  const visitors = num(values, "visitors");
  if (!Number.isFinite(conversions) || conversions < 0) return invalid({ conversions: "Conversions cannot be negative." });
  if (!finitePositive(visitors)) return invalid({ visitors: "Visitors or sessions must be greater than zero because conversion rate divides by them." });
  const rate = (conversions / visitors) * 100;
  return {
    errors: {},
    results: [
      { label: "Conversion rate", value: percent(rate, 3), primary: true, help: "Conversions divided by visitors or sessions." },
      { label: "Conversions per 100 visitors", value: numberValue(rate, 2) },
      { label: "Non-converting share", value: percent(Math.max(0, 100 - rate)) },
    ],
    note: "A conversion rate can exceed 100% when a platform counts multiple conversion actions per interaction. Confirm whether the conversion count is unique or every counted action.",
    table: { caption: "Rate examples at this traffic volume", columns: ["Conversions", "Conversion rate"], rows: [25, 45, 60, 90].map((count) => ({ label: `${count} conversions`, values: [percent((count / visitors) * 100)] })) },
  };
}

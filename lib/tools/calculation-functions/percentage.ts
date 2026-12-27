import type { CalculationResult, ParsedInputValues } from "../types";
import { formulaNumber, invalid, num, numberValue, percent, text } from "./helpers";

export function calculatePercentage(values: ParsedInputValues): CalculationResult {
  const mode = String(values.mode ?? "percent-of");

  if (mode === "percent-of") {
    const percentage = num(values, "percentage");
    const base = num(values, "base");
    if (!Number.isFinite(percentage)) return invalid({ percentage: "Percentage must be a valid number." });
    if (!Number.isFinite(base)) return invalid({ base: "Number must be a valid number." });
    const result = (percentage / 100) * base;
    return {
      errors: {},
      results: [
        { label: "Answer", value: numberValue(result, 4), primary: true },
        { label: "Calculation", value: text(`${formulaNumber(percentage)}% × ${formulaNumber(base)} ÷ 100 = ${formulaNumber(result)}`) },
      ],
      note: "To calculate a percentage of a number, convert the percentage to a decimal by dividing it by 100, then multiply by the number.",
    };
  }

  if (mode === "what-percent") {
    const part = num(values, "part");
    const whole = num(values, "whole");
    if (!Number.isFinite(part)) return invalid({ part: "Part must be a valid number." });
    if (!Number.isFinite(whole) || whole === 0) return invalid({ whole: "The whole cannot be zero because percentage divides by it." });
    const result = (part / whole) * 100;
    return {
      errors: {},
      results: [
        { label: "Answer", value: percent(result, 4), primary: true },
        { label: "Calculation", value: text(`${formulaNumber(part)} ÷ ${formulaNumber(whole)} × 100 = ${formulaNumber(result)}%`) },
      ],
      note: "“What percent” compares a part with the whole. The whole is always the denominator.",
    };
  }

  const initial = num(values, "initial");
  const final = num(values, "final");
  if (!Number.isFinite(initial) || initial === 0) return invalid({ initial: "The starting value cannot be zero because percentage change divides by it." });
  if (!Number.isFinite(final)) return invalid({ final: "Final value must be a valid number." });
  const change = final - initial;
  const result = (change / Math.abs(initial)) * 100;
  return {
    errors: {},
    results: [
      { label: result >= 0 ? "Percentage increase" : "Percentage decrease", value: percent(Math.abs(result), 4), primary: true, tone: result >= 0 ? "positive" : "negative" },
      { label: "Absolute change", value: numberValue(change, 4) },
      { label: "Calculation", value: text(`(${formulaNumber(final)} − ${formulaNumber(initial)}) ÷ ${formulaNumber(Math.abs(initial))} × 100 = ${formulaNumber(result)}%`) },
    ],
    note: "Percentage change uses the starting value as the denominator. Reversing the direction does not generally produce the same percentage.",
  };
}

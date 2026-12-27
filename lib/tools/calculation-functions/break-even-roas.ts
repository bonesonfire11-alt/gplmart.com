import type { CalculationResult, ParsedInputValues } from "../types";
import { finitePositive, invalid, money, num, optionalNum, percent, ratio } from "./helpers";

export function calculateBreakEvenRoas(values: ParsedInputValues): CalculationResult {
  const marginPct = num(values, "grossMarginPct");
  const targetProfitPct = optionalNum(values, "targetProfitMarginPct") ?? 0;
  const aov = optionalNum(values, "averageOrderValue");
  const currentRoas = optionalNum(values, "currentRoas");
  if (!finitePositive(marginPct) || marginPct > 100) return invalid({ grossMarginPct: "Gross margin must be greater than 0% and no more than 100%." });
  if (!Number.isFinite(targetProfitPct) || targetProfitPct < 0 || targetProfitPct >= marginPct) return invalid({ targetProfitMarginPct: "Target profit margin must be at least 0% and lower than gross margin." });
  if (aov !== undefined && (!Number.isFinite(aov) || aov <= 0)) return invalid({ averageOrderValue: "Average order value must be greater than zero or left blank." });
  if (currentRoas !== undefined && (!Number.isFinite(currentRoas) || currentRoas < 0)) return invalid({ currentRoas: "Current ROAS cannot be negative." });

  const margin = marginPct / 100;
  const targetMargin = targetProfitPct / 100;
  const breakEvenRoas = 1 / margin;
  const targetRoas = margin - targetMargin > 0 ? 1 / (margin - targetMargin) : null;
  const maxBreakEvenCpa = aov === undefined ? null : aov * margin;
  const maxTargetCpa = aov === undefined || targetRoas === null ? null : aov * (margin - targetMargin);
  const roasGap = currentRoas === undefined ? null : ((currentRoas - breakEvenRoas) / breakEvenRoas) * 100;
  const rows = [20, 30, 40, 50, 60].map((scenarioMargin) => ({
    label: `${scenarioMargin}% gross margin`,
    values: [ratio(1 / (scenarioMargin / 100)), aov === undefined ? money(null) : money(aov * (scenarioMargin / 100)), percent(scenarioMargin)],
  }));

  return {
    errors: {},
    results: [
      { label: "Break-even ROAS", value: ratio(breakEvenRoas), primary: true, help: "Revenue per unit of ad spend required to cover direct costs before profit." },
      { label: "Target-profit ROAS", value: ratio(targetRoas), primary: true, help: "ROAS required to leave the entered target profit margin after ad spend." },
      ...(maxBreakEvenCpa === null ? [] : [{ label: "Maximum break-even CPA", value: money(maxBreakEvenCpa), help: "Average order value multiplied by gross margin." }]),
      ...(maxTargetCpa === null ? [] : [{ label: "Maximum target-profit CPA", value: money(maxTargetCpa) }]),
      ...(roasGap === null ? [] : [{ label: "Current ROAS vs break-even", value: percent(roasGap), tone: roasGap >= 0 ? "positive" as const : "negative" as const, help: "Positive means current ROAS is above the break-even line." }]),
    ],
    note: "Gross margin must mean the percentage of revenue left after product, fulfillment, payment and other non-advertising direct costs. If overhead or salary must also be covered, lower the margin input or increase the target-profit margin.",
    table: { caption: "Break-even scenarios by margin", columns: ["Scenario", "Break-even ROAS", "Max CPA", "Gross margin"], rows },
  };
}

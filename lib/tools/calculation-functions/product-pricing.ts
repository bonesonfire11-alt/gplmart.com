import type { CalculationResult, ParsedInputValues } from "../types";
import { finitePositive, invalid, money, nonNegativeErrors, num, optionalNum, percent, validRate } from "./helpers";

export function calculateProductPricing(values: ParsedInputValues): CalculationResult {
  const mode = String(values.mode ?? "target-margin");
  const cost = num(values, "productCost");
  if (!finitePositive(cost)) return invalid({ productCost: "Product cost must be greater than zero." });
  const common = nonNegativeErrors(values, ["shippingCost", "otherCost", "paymentFixedFee"]);
  if (Object.keys(common).length) return invalid(common);
  const target = num(values, "targetPct");
  const feePct = num(values, "paymentFeePct");
  if (!validRate(target)) return invalid({ targetPct: "Target must be at least 0% and below 100%." });
  if (!validRate(feePct)) return invalid({ paymentFeePct: "Payment fee rate must be at least 0% and below 100%." });
  const competitor = optionalNum(values, "competitorPrice");
  if (competitor !== undefined && (!Number.isFinite(competitor) || competitor < 0)) return invalid({ competitorPrice: "Competitor price must be a valid non-negative amount or left blank." });

  const landedCost = cost + num(values, "shippingCost") + num(values, "otherCost");
  const rate = feePct / 100;
  const targetRate = target / 100;
  const fixed = num(values, "paymentFixedFee");
  const denominator = mode === "target-markup" ? 1 - rate : 1 - rate - targetRate;
  if (denominator <= 0) return invalid({ targetPct: "The target is impossible after the entered payment fee rate. Lower the target or fee rate." });
  const requiredPrice = mode === "target-markup" ? (landedCost * (1 + targetRate) + fixed) / denominator : (landedCost + fixed) / denominator;
  const paymentFee = requiredPrice * rate + fixed;
  const profit = requiredPrice - landedCost - paymentFee;
  const margin = (profit / requiredPrice) * 100;
  const markup = (profit / landedCost) * 100;
  const competitorDelta = competitor === undefined || competitor === 0 ? null : ((requiredPrice - competitor) / competitor) * 100;
  const rows = [20, 30, 40, 50].map((targetPct) => {
    const scenarioTarget = targetPct / 100;
    const scenarioDenominator = mode === "target-markup" ? 1 - rate : 1 - rate - scenarioTarget;
    const price = scenarioDenominator > 0 ? (mode === "target-markup" ? (landedCost * (1 + scenarioTarget) + fixed) / scenarioDenominator : (landedCost + fixed) / scenarioDenominator) : null;
    const scenarioFee = price === null ? null : price * rate + fixed;
    const scenarioProfit = price === null || scenarioFee === null ? null : price - landedCost - scenarioFee;
    return { label: `${targetPct}% ${mode === "target-markup" ? "markup" : "margin"}`, values: [money(price), money(scenarioProfit), percent(price && scenarioProfit !== null ? (scenarioProfit / price) * 100 : null)] };
  });

  return {
    errors: {},
    results: [
      { label: "Required selling price", value: money(requiredPrice), primary: true, help: mode === "target-markup" ? "Price needed to preserve the target markup after the entered payment fee." : "Price needed to preserve the target margin after the entered payment fee." },
      { label: "Expected profit per unit", value: money(profit), primary: true, tone: profit >= 0 ? "positive" : "negative" },
      { label: "Resulting margin", value: percent(margin), help: "Profit divided by selling price after payment fees." },
      { label: "Resulting markup", value: percent(markup), help: "Profit divided by landed cost after payment fees." },
      ...(competitor !== undefined ? [{ label: "Price vs competitor", value: percent(competitorDelta), help: "Positive means your required price is above the competitor price; negative means it is below." }] : []),
    ],
    note: "The reverse calculation includes percentage and fixed payment fees. It does not include advertising, discounts, marketplace commissions, taxes or returns unless those amounts are added to the cost inputs.",
    table: { caption: "Side-by-side pricing scenarios", columns: ["Target", "Required price", "Profit", "Margin"], rows },
  };
}

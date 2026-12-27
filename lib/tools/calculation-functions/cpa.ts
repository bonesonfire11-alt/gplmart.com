import type { CalculationResult, ParsedInputValues } from "../types";
import { finitePositive, invalid, money, numberValue, num, optionalNum, percent } from "./helpers";

export function calculateCpa(values: ParsedInputValues): CalculationResult {
  const mode = String(values.mode ?? "rate");
  const spend = num(values, "spend");
  const conversions = num(values, "conversions");
  const targetCpa = num(values, "targetCpa");

  if (mode === "budget") {
    if (!finitePositive(conversions)) return invalid({ conversions: "Conversion goal must be greater than zero." });
    if (!finitePositive(targetCpa)) return invalid({ targetCpa: "Target CPA must be greater than zero." });
    const budget = conversions * targetCpa;
    return {
      errors: {},
      results: [
        { label: "Budget needed", value: money(budget), primary: true, help: "Conversion goal multiplied by target CPA." },
        { label: "Conversion goal", value: numberValue(conversions, 0) },
        { label: "Target CPA", value: money(targetCpa) },
      ],
      note: "CPA is a campaign-level cost per tracked action. It does not include sales salaries, tools, creative production or overhead unless those costs are intentionally added to the spend input.",
      table: { caption: "Budget at different CPAs", columns: ["CPA", "Budget"], rows: [20, 35, 50, 75].map((cpa) => ({ label: `CPA ${cpa}`, values: [money(conversions * cpa)] })) },
    };
  }

  if (mode === "conversions") {
    if (!finitePositive(spend)) return invalid({ spend: "Spend or budget must be greater than zero." });
    if (!finitePositive(targetCpa)) return invalid({ targetCpa: "Expected CPA must be greater than zero." });
    const estimated = spend / targetCpa;
    return {
      errors: {},
      results: [
        { label: "Estimated conversions", value: numberValue(estimated, 2), primary: true },
        { label: "Whole conversions estimate", value: numberValue(Math.floor(estimated), 0), primary: true },
        { label: "Spend or budget", value: money(spend) },
      ],
      note: "The estimate assumes CPA remains constant. CPA often worsens when campaigns scale beyond their highest-intent audience or best inventory.",
      table: { caption: "Conversions at different CPAs", columns: ["CPA", "Estimated conversions"], rows: [20, 35, 50, 75].map((cpa) => ({ label: `CPA ${cpa}`, values: [numberValue(spend / cpa, 2)] })) },
    };
  }

  const comparison = optionalNum(values, "comparisonCpa");
  if (!finitePositive(spend)) return invalid({ spend: "Spend must be greater than zero." });
  if (!finitePositive(conversions)) return invalid({ conversions: "Conversions must be greater than zero because CPA divides by conversions." });
  if (comparison !== undefined && (!Number.isFinite(comparison) || comparison <= 0)) return invalid({ comparisonCpa: "Target CPA must be greater than zero or left blank." });
  const cpa = spend / conversions;
  const variance = comparison === undefined ? null : ((cpa - comparison) / comparison) * 100;
  return {
    errors: {},
    results: [
      { label: "Cost per acquisition", value: money(cpa), primary: true, help: "Advertising spend divided by tracked acquisitions or conversions." },
      { label: "Conversions per currency unit", value: numberValue(1 / cpa, 4) },
      { label: "Cost per 10 conversions", value: money(cpa * 10) },
      ...(variance === null ? [] : [{ label: "CPA vs target", value: percent(variance), tone: variance <= 0 ? "positive" as const : "negative" as const, help: "Positive means CPA is above target; negative means it is below target." }]),
    ],
    note: "CPA is not the same as customer acquisition cost. CPA usually measures one campaign action; CAC includes broader sales and marketing costs across all new customers in a period.",
    table: { caption: "CPA examples at this conversion volume", columns: ["Spend", "CPA"], rows: [500, 1200, 2500, 5000].map((amount) => ({ label: `Spend ${amount}`, values: [money(amount / conversions)] })) },
  };
}

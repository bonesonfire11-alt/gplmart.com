import type { CalculationResult, ParsedInputValues } from "../types";
import { finitePositive, invalid, money, numberValue, num } from "./helpers";

export function calculateCpm(values: ParsedInputValues): CalculationResult {
  const mode = String(values.mode ?? "rate");
  const spend = num(values, "spend");
  const impressions = num(values, "impressions");
  const targetCpm = num(values, "targetCpm");

  if (mode === "budget") {
    if (!finitePositive(impressions)) return invalid({ impressions: "Impression goal must be greater than zero." });
    if (!finitePositive(targetCpm)) return invalid({ targetCpm: "Target CPM must be greater than zero." });
    const budget = (impressions / 1000) * targetCpm;
    return {
      errors: {},
      results: [
        { label: "Budget needed", value: money(budget), primary: true, help: "Impression goal divided by 1,000 and multiplied by target CPM." },
        { label: "Impression goal", value: numberValue(impressions, 0) },
        { label: "Target CPM", value: money(targetCpm) },
      ],
      note: "CPM is a cost per thousand impressions, not necessarily cost per thousand viewable impressions. Use viewable impressions if that is how the platform bills.",
      table: { caption: "Budget at different CPMs", columns: ["CPM", "Budget"], rows: [5, 10, 15, 25].map((cpm) => ({ label: `CPM ${cpm}`, values: [money((impressions / 1000) * cpm)] })) },
    };
  }

  if (mode === "impressions") {
    if (!finitePositive(spend)) return invalid({ spend: "Spend or budget must be greater than zero." });
    if (!finitePositive(targetCpm)) return invalid({ targetCpm: "Expected CPM must be greater than zero." });
    const estimatedImpressions = (spend / targetCpm) * 1000;
    return {
      errors: {},
      results: [
        { label: "Estimated impressions", value: numberValue(estimatedImpressions, 0), primary: true },
        { label: "Spend or budget", value: money(spend) },
        { label: "Expected CPM", value: money(targetCpm) },
      ],
      note: "The estimate assumes constant average CPM. Reach, frequency, audience size and auction competition can all change delivery before the budget is exhausted.",
      table: { caption: "Impressions at different CPMs", columns: ["CPM", "Estimated impressions"], rows: [5, 10, 15, 25].map((cpm) => ({ label: `CPM ${cpm}`, values: [numberValue((spend / cpm) * 1000, 0)] })) },
    };
  }

  if (!finitePositive(spend)) return invalid({ spend: "Spend must be greater than zero." });
  if (!finitePositive(impressions)) return invalid({ impressions: "Impressions must be greater than zero because CPM divides by them." });
  const cpm = (spend / impressions) * 1000;
  return {
    errors: {},
    results: [
      { label: "CPM", value: money(cpm, 3), primary: true, help: "Spend divided by impressions, multiplied by 1,000." },
      { label: "Cost per impression", value: money(spend / impressions, 4) },
      { label: "Impressions per currency unit", value: numberValue(impressions / spend, 1) },
    ],
    note: "Compare CPM only with a consistent impression definition. Viewable CPM, served impressions and reach are different measurements.",
    table: { caption: "CPM examples at this impression volume", columns: ["Spend", "CPM"], rows: [100, 250, 500, 1000].map((amount) => ({ label: `Spend ${amount}`, values: [money((amount / impressions) * 1000, 3)] })) },
  };
}

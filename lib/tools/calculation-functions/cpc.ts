import type { CalculationResult, ParsedInputValues } from "../types";
import { finitePositive, invalid, money, numberValue, num } from "./helpers";

export function calculateCpc(values: ParsedInputValues): CalculationResult {
  const mode = String(values.mode ?? "rate");
  const spend = num(values, "spend");
  const clicks = num(values, "clicks");
  const targetCpc = num(values, "targetCpc");

  if (mode === "budget") {
    if (!finitePositive(clicks)) return invalid({ clicks: "Click goal must be greater than zero." });
    if (!finitePositive(targetCpc)) return invalid({ targetCpc: "Target CPC must be greater than zero." });
    const budget = clicks * targetCpc;
    return {
      errors: {},
      results: [
        { label: "Budget needed", value: money(budget), primary: true, help: "Click goal multiplied by target average CPC." },
        { label: "Click goal", value: numberValue(clicks, 0) },
        { label: "Target CPC", value: money(targetCpc) },
      ],
      note: "Average CPC is not the same as a maximum bid. Auction prices can vary by query, audience, placement and time, so include a budget buffer when planning.",
      table: { caption: "Budget at different CPCs", columns: ["CPC", "Budget"], rows: [0.5, 1, 2, 3].map((cpc) => ({ label: `CPC ${cpc.toFixed(2)}`, values: [money(clicks * cpc)] })) },
    };
  }

  if (mode === "clicks") {
    if (!finitePositive(spend)) return invalid({ spend: "Spend or budget must be greater than zero." });
    if (!finitePositive(targetCpc)) return invalid({ targetCpc: "Expected CPC must be greater than zero." });
    const estimatedClicks = spend / targetCpc;
    return {
      errors: {},
      results: [
        { label: "Estimated clicks", value: numberValue(estimatedClicks, 1), primary: true },
        { label: "Whole clicks estimate", value: numberValue(Math.floor(estimatedClicks), 0), primary: true },
        { label: "Spend or budget", value: money(spend) },
      ],
      note: "The estimate assumes average CPC stays constant. In practice CPC often rises as a campaign exhausts the cheapest inventory or audience segments.",
      table: { caption: "Clicks at different CPCs", columns: ["CPC", "Estimated clicks"], rows: [0.5, 1, 2, 3].map((cpc) => ({ label: `CPC ${cpc.toFixed(2)}`, values: [numberValue(spend / cpc, 1)] })) },
    };
  }

  if (!finitePositive(spend)) return invalid({ spend: "Spend must be greater than zero." });
  if (!finitePositive(clicks)) return invalid({ clicks: "Clicks must be greater than zero because CPC divides by clicks." });
  const cpc = spend / clicks;
  return {
    errors: {},
    results: [
      { label: "Cost per click", value: money(cpc, 3), primary: true, help: "Advertising spend divided by clicks." },
      { label: "Clicks per currency unit", value: numberValue(1 / cpc, 3) },
      { label: "Cost per 100 clicks", value: money(cpc * 100) },
    ],
    note: "Use the same click definition as the platform report. A cost per link click can be materially different from cost per all click on social platforms.",
    table: { caption: "CPC examples at this click volume", columns: ["Spend", "CPC"], rows: [100, 250, 500, 1000].map((amount) => ({ label: `Spend ${amount}`, values: [money(amount / clicks, 3)] })) },
  };
}

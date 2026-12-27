import type { CalculationResult, ParsedInputValues } from "../types";
import { finitePositive, invalid, numberValue, num, percent, validRate } from "./helpers";

export function calculateCtr(values: ParsedInputValues): CalculationResult {
  const mode = String(values.mode ?? "rate");
  const targetCtr = num(values, "targetCtrPct");

  if (mode === "clicks-needed") {
    const impressions = num(values, "impressions");
    if (!finitePositive(impressions)) return invalid({ impressions: "Impressions must be greater than zero." });
    if (!validRate(targetCtr, true) || targetCtr === 0) return invalid({ targetCtrPct: "Target CTR must be greater than 0% and no more than 100%." });
    const clicks = impressions * (targetCtr / 100);
    return {
      errors: {},
      results: [
        { label: "Clicks needed", value: numberValue(clicks, 2), primary: true },
        { label: "Whole clicks target", value: numberValue(Math.ceil(clicks), 0), primary: true },
        { label: "Target CTR", value: percent(targetCtr) },
      ],
      note: "CTR planning is only meaningful when the impression definition and placement are consistent. Link clicks and all clicks can produce different CTR values.",
      table: { caption: "Click targets by CTR", columns: ["CTR", "Clicks", "Whole target"], rows: [1, 1.5, 2, 3].map((rate) => ({ label: `${rate}%`, values: [numberValue(impressions * (rate / 100), 2), numberValue(Math.ceil(impressions * (rate / 100)), 0)] })) },
    };
  }

  if (mode === "impressions-needed") {
    const clicks = num(values, "clicks");
    if (!finitePositive(clicks)) return invalid({ clicks: "Click goal must be greater than zero." });
    if (!validRate(targetCtr, true) || targetCtr === 0) return invalid({ targetCtrPct: "Expected CTR must be greater than 0% and no more than 100%." });
    const impressions = clicks / (targetCtr / 100);
    return {
      errors: {},
      results: [
        { label: "Impressions needed", value: numberValue(impressions, 0), primary: true },
        { label: "Click goal", value: numberValue(clicks, 0) },
        { label: "Expected CTR", value: percent(targetCtr) },
      ],
      note: "Required impressions are an average scenario. Delivery, audience size, frequency and auction competition can prevent the forecast from being reached.",
      table: { caption: "Impressions needed at different CTRs", columns: ["CTR", "Impressions needed"], rows: [1, 1.5, 2, 3].map((rate) => ({ label: `${rate}%`, values: [numberValue(clicks / (rate / 100), 0)] })) },
    };
  }

  const clicks = num(values, "clicks");
  const impressions = num(values, "impressions");
  if (!Number.isFinite(clicks) || clicks < 0) return invalid({ clicks: "Clicks cannot be negative." });
  if (!finitePositive(impressions)) return invalid({ impressions: "Impressions must be greater than zero because CTR divides by them." });
  const ctr = (clicks / impressions) * 100;
  return {
    errors: {},
    results: [
      { label: "Click-through rate", value: percent(ctr, 3), primary: true, help: "Clicks divided by impressions." },
      { label: "Clicks per 1,000 impressions", value: numberValue((clicks / impressions) * 1000, 2) },
      { label: "Impressions per click", value: numberValue(clicks === 0 ? null : impressions / clicks, 1) },
    ],
    note: "Use link clicks when evaluating traffic quality. All-click CTR includes reactions, comments, profile taps and other interactions that may never reach your landing page.",
    table: { caption: "CTR examples at this impression volume", columns: ["Clicks", "CTR"], rows: [25, 60, 100, 150].map((count) => ({ label: `${count} clicks`, values: [percent((count / impressions) * 100)] })) },
  };
}

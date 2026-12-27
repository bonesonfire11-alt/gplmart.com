import type { CalculationResult, ParsedInputValues } from "../types";
import { invalid, money, num, ratio } from "./helpers";

export function calculateRoas(values: ParsedInputValues): CalculationResult {
  const revenue = num(values, "adRevenue");
  const spend = num(values, "adSpend");
  const grossProfit = values.grossProfitBeforeAds;
  if (!Number.isFinite(revenue) || revenue < 0) return invalid({ adRevenue: "Advertising revenue cannot be negative." });
  if (!Number.isFinite(spend) || spend <= 0) return invalid({ adSpend: "Ad spend must be greater than zero because ROAS divides by spend." });
  if (grossProfit !== undefined && (typeof grossProfit !== "number" || !Number.isFinite(grossProfit))) {
    return invalid({ grossProfitBeforeAds: "Gross profit before ads must be a valid number or left blank." });
  }

  const roas = revenue / spend;
  const hasProfit = typeof grossProfit === "number";
  const profitAfterAds = hasProfit ? grossProfit - spend : null;
  const poas = hasProfit ? grossProfit / spend : null;

  const results: CalculationResult["results"] = [
    { label: "ROAS", value: ratio(roas, 2), primary: true, help: "Advertising revenue divided by advertising spend." },
    { label: "Revenue per currency unit spent", value: money(roas, 2), help: "The same ratio expressed as revenue per unit of ad spend." },
    { label: "Advertising revenue", value: money(revenue) },
    { label: "Advertising spend", value: money(spend) },
  ];

  if (hasProfit) {
    results.push(
      { label: "Gross profit before ads", value: money(grossProfit), help: "Profit before deducting this campaign's ad spend." },
      { label: "Profit after ad spend", value: money(profitAfterAds), tone: (profitAfterAds ?? 0) >= 0 ? "positive" : "negative" },
      { label: "Profit-on-ad-spend ratio", value: ratio(poas, 2), help: "Gross profit divided by ad spend. This is not ROAS." },
    );
  }

  return {
    errors: {},
    results,
    note:
      "ROAS measures revenue returned per unit of advertising spend. It does not measure profit. A campaign can show a strong ROAS and still lose money once product costs, fees, shipping and overhead are included.",
    table: {
      caption: "ROAS calculation breakdown",
      columns: ["Measure", "Amount"],
      rows: [
        { label: "Revenue attributed to ads", values: [money(revenue)] },
        { label: "Advertising spend", values: [money(spend)] },
        { label: "ROAS", values: [ratio(roas)] },
        ...(hasProfit
          ? [
              { label: "Gross profit before ads", values: [money(grossProfit)] },
              { label: "Profit after ad spend", values: [money(profitAfterAds)] },
            ]
          : []),
      ],
    },
  };
}

import type { CalculationResult, ParsedInputValues } from "../types";
import { finitePositive, invalid, money, num, numberValue, validRate } from "./helpers";

export function calculateAdsenseRevenue(values: ParsedInputValues): CalculationResult {
  const pageviews = num(values, "pageviewsPerDay");
  const adsPerPage = num(values, "adsPerPage");
  const viewabilityPct = num(values, "viewabilityPct");
  const ctrPct = num(values, "ctrPct");
  const cpc = num(values, "cpc");
  const days = num(values, "daysPerMonth");
  if (!finitePositive(pageviews)) return invalid({ pageviewsPerDay: "Daily pageviews must be greater than zero." });
  if (!finitePositive(adsPerPage)) return invalid({ adsPerPage: "Ads per page must be greater than zero." });
  if (!validRate(viewabilityPct, true) || viewabilityPct === 0) return invalid({ viewabilityPct: "Viewability must be greater than 0% and no more than 100%." });
  if (!validRate(ctrPct, true) || ctrPct === 0) return invalid({ ctrPct: "CTR must be greater than 0% and no more than 100%." });
  if (!finitePositive(cpc)) return invalid({ cpc: "CPC must be greater than zero." });
  if (!finitePositive(days)) return invalid({ daysPerMonth: "Days per month must be greater than zero." });

  const viewableAdImpressions = pageviews * adsPerPage * (viewabilityPct / 100);
  const clicks = viewableAdImpressions * (ctrPct / 100);
  const dailyRevenue = clicks * cpc;
  const monthlyRevenue = dailyRevenue * days;
  const pageRpm = (dailyRevenue / pageviews) * 1000;
  const adRpm = (dailyRevenue / viewableAdImpressions) * 1000;
  const rows = [0.5, 0.8, 1.2, 1.8].map((ctr) => {
    const scenarioClicks = viewableAdImpressions * (ctr / 100);
    const scenarioDaily = scenarioClicks * cpc;
    return { label: `${ctr}% ad CTR`, values: [numberValue(scenarioClicks, 1), money(scenarioDaily), money(scenarioDaily * days)] };
  });

  return {
    errors: {},
    results: [
      { label: "Estimated monthly revenue", value: money(monthlyRevenue), primary: true, help: "Estimated daily revenue multiplied by the entered days per month." },
      { label: "Estimated daily revenue", value: money(dailyRevenue), primary: true },
      { label: "Estimated daily clicks", value: numberValue(clicks, 1) },
      { label: "Page RPM", value: money(pageRpm), help: "Estimated revenue per 1,000 pageviews." },
      { label: "Ad RPM", value: money(adRpm), help: "Estimated revenue per 1,000 viewable ad impressions." },
    ],
    note: "AdSense revenue is controlled by auction demand, geography, viewability, ad density, invalid traffic filtering and policy constraints. This calculator only multiplies the assumptions you enter; it does not predict or guarantee earnings.",
    table: { caption: "Revenue sensitivity to ad CTR", columns: ["CTR", "Daily clicks", "Daily revenue", "Monthly revenue"], rows },
  };
}

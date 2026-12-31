import { defineTool, link } from "./define";
import { autoMoneyInput, distanceUnitSelect } from "./auto-inputs";
import { editablePercent } from "./energy-inputs";
import { currencyInput, moneyInput } from "./shared";

export const carDepreciationCalculator = defineTool({
  id: "car-depreciation",
  category: "automotive",
  title: "Car Depreciation Calculator",
  shortTitle: "Car depreciation",
  description: "Project vehicle value over time with editable first-year and ongoing depreciation rates, optional current-value anchoring, annual schedule and chart.",
  keywords: ["car depreciation calculator", "vehicle depreciation calculator", "how much does a car depreciate", "car value over time calculator", "car resale value estimator"],
  icon: "car",
  inputs: [
    currencyInput(),
    autoMoneyInput("purchasePrice", "Purchase price", "35000"),
    editablePercent("firstYearPct", "First-year depreciation (%)", "20", "Editable estimate. Actual first-year loss varies sharply by vehicle and market."),
    editablePercent("laterYearPct", "Depreciation in later years (%)", "12", "Applied each year to the remaining value."),
    moneyInput("currentAge", "Current vehicle age (years)", "0", "Use zero when projecting from purchase.", { min: 0, step: 0.5 }),
    autoMoneyInput("currentValue", "Observed current value (optional)", "0", "Enter zero to use the rate model. A positive value anchors the future projection."),
    moneyInput("yearsProjected", "Additional years to project", "5", undefined, { min: 1, max: 20, step: 1 }),
    distanceUnitSelect(),
    moneyInput("annualDistance", "Annual distance in selected unit (optional)", "12000", "Used only for depreciation per distance. Enter zero to hide that result.", { min: 0, step: 500 }),
  ],
  formula: "Value after year n = price × (1 − first-year rate) × (1 − later rate)^(n − 1)",
  explain: "The first year can use a different rate because many vehicles experience their largest percentage decline early. If you enter an observed current value, the later-years curve is scaled so the projection starts from that value rather than the hypothetical rate-only value. Distance is converted internally so per-mile and per-kilometer results remain consistent.",
  example: { title: "35,000 purchase, 20% first year then 12%", steps: ["After year one the rate-only value is 35,000 × 80% = 28,000.", "Four more years at 12% multiply it by 0.88⁴.", "The projected year-five value is about 16,790."], result: "Total illustrated depreciation is about 18,210, or roughly 52% of the purchase price." },
  howTo: ["Enter purchase price and separate first-year and later annual rates.", "Set current age and observed value when modeling a vehicle you already own.", "Choose how many additional years to project.", "Use annual distance if you want a simple depreciation-per-mile figure."],
  sections: [
    ["Rates are not universal", "Model supply, incentives, reliability, mileage, condition, accident history, fuel prices and local demand can make actual resale very different. Treat every rate as an editable scenario."],
    ["Depreciation is partly mileage-driven", "High mileage often lowers resale value, but this calculator does not pretend to know a vehicle-specific mileage curve. It reports total depreciation divided by entered distance only as a simple cost-per-mile lens."],
  ],
  faq: [["Why anchor to current value?", "If the car has already depreciated differently from the generic rate model, future projections should start from the real estimated value rather than a hypothetical value."], ["Is this the same as an appraisal?", "No. It is a scenario projection. Use current comparable listings, dealer offers or a professional appraisal for a real valuation."]],
  related: ["car-ownership-cost", "car-loan", "car-lease", "fuel-cost"],
  references: [link("https://www.aaa.com/autorepair/drivingcosts", "AAA: depreciation in ownership costs"), link("https://www.consumerfinance.gov/consumer-tools/auto-loans/", "CFPB auto financing resources")],
  disclaimer: "A value-over-time scenario, not an appraisal, resale guarantee or financial advice. Actual vehicle values depend on market, mileage, condition and history.",
});

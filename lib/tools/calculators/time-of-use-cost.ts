import { defineTool, link } from "./define";
import { kwhInput, tariffInput } from "./energy-inputs";
import { currencyInput, moneyInput } from "./shared";

export const timeOfUseCostCalculator = defineTool({
  id: "time-of-use-cost",
  category: "energy",
  title: "Time-of-Use Electricity Cost Calculator",
  shortTitle: "Time-of-use cost",
  description: "Compare peak, shoulder and off-peak electricity charges with a flat tariff using your own monthly consumption split, rates and fixed charges.",
  keywords: ["time of use electricity cost calculator", "peak off peak electricity calculator", "tou rate comparison calculator", "flat rate vs time of use electricity", "peak shoulder off peak cost"],
  icon: "bar-chart",
  inputs: [
    currencyInput(),
    kwhInput("peakKwh", "Peak consumption per month (kWh)", "180"),
    tariffInput("peakRate", "Peak rate per kWh", "0.32"),
    kwhInput("shoulderKwh", "Shoulder consumption per month (kWh)", "160"),
    tariffInput("shoulderRate", "Shoulder rate per kWh", "0.20"),
    kwhInput("offPeakKwh", "Off-peak consumption per month (kWh)", "260"),
    tariffInput("offPeakRate", "Off-peak rate per kWh", "0.11"),
    tariffInput("flatRate", "Flat tariff per kWh", "0.18"),
    moneyInput("fixedMonthly", "Fixed charge per month", "10", "Included in both plans so it does not distort the comparison. Editable illustrative value."),
  ],
  formula: "TOU cost = peak kWh × peak rate + shoulder kWh × shoulder rate + off-peak kWh × off-peak rate + fixed charge",
  explain: "The same monthly consumption is priced twice: once by time period and once at the flat rate. The effective time-of-use rate is total energy charges divided by total kWh. Positive savings mean time-of-use is cheaper for the entered pattern.",
  example: { title: "600 kWh split across three periods", steps: ["180 × 0.32 + 160 × 0.20 + 260 × 0.11 = 118.20 in energy charges.", "The flat example costs 600 × 0.18 = 108.00.", "Before the same fixed charge, the time-of-use illustration costs 10.20 more each month."], result: "The annual difference is 122.40 in this example; moving consumption off-peak can change the answer." },
  howTo: ["Use a utility bill or interval data to estimate kWh in each period.", "Enter the exact rates and fixed charge from the plans being compared.", "If your tariff has only two periods, enter zero for shoulder consumption and rate.", "Check seasonal and weekend rules separately because they are not inferred."],
  sections: [
    ["The usage split matters as much as the rates", "A cheap overnight rate does not help if most consumption remains in the peak window. The peak share of cost shows whether a small amount of peak energy is causing a large share of the bill."],
    ["What this comparison excludes", "Demand charges, minimum bills, tiered pricing, critical-peak events, export credits and seasonal rate changes can alter a real plan. Add their average effect manually or treat this as an energy-rate comparison only."],
  ],
  faq: [["Should fixed charges be included?", "Yes when comparing real monthly bills, but identical fixed charges do not change which plan is cheaper. They are shown separately for transparency."], ["How do I find my consumption by period?", "Some utilities show hourly or period usage in an online account. Without it, estimate which large appliances run in each window."]],
  related: ["electricity-bill", "kwh-consumption", "ev-charging-cost", "standby-power-cost"],
  references: [link("https://www.energy.gov/cmei/femp/federal-demand-flexibility", "Energy.gov: time-variable electricity pricing"), link("https://www.eia.gov/energyexplained/electricity/prices-and-factors-affecting-prices.php", "EIA: electricity prices and rate structures")],
  disclaimer: "A tariff scenario using your inputs, not a recommendation to switch plans. Verify current rates, time windows, demand charges and contract terms with the utility.",
});

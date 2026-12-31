import { defineTool, link } from "./define";
import { editablePercent, kwhInput, tariffInput } from "./energy-inputs";
import { countInput, currencyInput, moneyInput } from "./shared";

export const solarPaybackCalculator = defineTool({
  id: "solar-payback",
  category: "energy",
  title: "Solar Payback Calculator",
  shortTitle: "Solar payback",
  description: "Model solar payback from cost, incentives, generation, self-consumption, retail/export rates, maintenance, degradation and price escalation.",
  keywords: ["solar payback calculator", "solar panel payback period calculator", "solar roi calculator", "solar break even calculator", "solar savings calculator with degradation"],
  icon: "sun",
  popular: true,
  inputs: [
    currencyInput(),
    moneyInput("installationCost", "Installed system cost", "18000", "Editable illustrative value. Use the full quote before incentives."),
    moneyInput("incentive", "Incentives or tax credits", "0", "Enter only incentives you reasonably expect to receive."),
    kwhInput("annualGenerationKwh", "Year-one generation (kWh)", "9000", "Use a site-specific estimate where possible."),
    editablePercent("selfConsumptionPct", "Self-consumption (%)", "50", "Share of solar generation used on-site instead of exported."),
    tariffInput("retailRate", "Retail electricity rate per kWh", "0.18"),
    tariffInput("exportRate", "Export compensation per kWh", "0.06"),
    moneyInput("maintenanceYearly", "Maintenance cost per year", "150", "Editable allowance for cleaning, monitoring, service or other recurring costs."),
    editablePercent("degradationPct", "Annual generation degradation (%)", "0.5", "Editable assumption. Manufacturer warranty data can provide a starting point."),
    editablePercent("escalationPct", "Annual electricity price escalation (%)", "2", "A scenario assumption, not a forecast. Enter 0 to hold rates constant."),
    countInput("years", "Analysis period (years)", "25", undefined, { min: 1, max: 40 }),
  ],
  formula: "Annual savings = generation × [self-use × retail rate + exported share × export rate] − maintenance; generation degrades each year",
  explain: "Self-consumed electricity is valued at the retail rate because it avoids purchases. Exported electricity is valued at the export compensation rate. Generation declines by the degradation assumption while the retail rate can escalate by the scenario rate entered.",
  example: { title: "18,000 system generating 9,000 kWh", steps: ["At 50% self-use, year-one value is 9,000 × (50% × 0.18 + 50% × 0.06) = 1,080.", "After 150 maintenance, first-year net savings are 930.", "Before degradation and escalation, simple payback is about 19.35 years."], result: "With 0.5% degradation and 2% rate escalation, the example model pays back a little sooner, but the schedule is a scenario rather than a promise." },
  howTo: ["Enter the installed quote and incentives separately.", "Use annual generation from a site-specific production estimate where possible.", "Estimate how much generation you use directly rather than export.", "Test degradation, maintenance and electricity-price escalation as assumptions, not facts."],
  sections: [
    ["Self-consumption drives value", "When export compensation is lower than the retail rate, using solar energy on-site is worth more than exporting it. Batteries, EV charging and daytime loads can change self-use, but they add their own costs."],
    ["What this model leaves out", "Financing, taxes, insurance, inverter replacement, roof removal and reinstalling, outages, equipment failure, rate-plan redesign and future policy changes are not automatic. Include known costs in the editable inputs or treat the result as incomplete."],
  ],
  faq: [["Is payback guaranteed?", "No. Generation, electricity prices, export rules, equipment reliability and self-consumption can all differ from the assumptions. This is a scenario model."], ["Why does the cumulative table start negative?", "It starts with the net installation cost as a cash outflow, then adds each year's net savings. Payback is when cumulative cash position first reaches zero."]],
  related: ["solar-panel-sizing", "solar-battery-capacity", "time-of-use-cost", "electricity-bill"],
  references: [link("https://pvwatts.nlr.gov/pvwatts.php", "NLR PVWatts production estimator"), link("https://www.energy.gov/cmei/systems/homeowners-guide-solar", "Energy.gov: homeowner's guide to solar")],
  disclaimer: "A simplified financial scenario, not a guarantee of savings, investment advice or a solar system design. Verify production, incentives, tariffs, export rules and quotes before deciding.",
});

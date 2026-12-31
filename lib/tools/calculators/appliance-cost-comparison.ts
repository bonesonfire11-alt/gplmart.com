import { defineTool, link, rows, textField } from "./define";
import { applianceRowsHelp, tariffInput } from "./energy-inputs";
import { countInput, currencyInput, moneyInput } from "./shared";

export const applianceCostComparisonCalculator = defineTool({
  id: "appliance-cost-comparison",
  category: "energy",
  title: "Appliance Running Cost Comparison Calculator",
  shortTitle: "Appliance comparison",
  description: "Compare two or more appliances by purchase cost, annual electricity use, maintenance, lifetime cost, potential savings and efficient-model break-even period.",
  keywords: ["appliance running cost comparison calculator", "appliance lifetime cost calculator", "efficient appliance payback calculator", "appliance total cost of ownership", "compare appliance energy costs"],
  icon: "scale",
  inputs: [
    currencyInput(),
    rows("appliances", "Appliance choices", "Appliance", [
      textField("name", "Model or choice"),
      moneyInput("purchaseCost", "Purchase cost", "600", "Editable example price. Include delivery or installation if you want it in ownership cost."),
      moneyInput("powerWatts", "Average power in use (W)", "150", applianceRowsHelp, { step: 1 }),
      moneyInput("hoursPerDay", "Hours used per day", "4", undefined, { max: 24, step: 0.25 }),
      moneyInput("maintenanceYearly", "Maintenance per year", "0", "Include filters, service or other recurring non-energy costs."),
    ], [
      { name: "Standard model", purchaseCost: "600", powerWatts: "150", hoursPerDay: "4", maintenanceYearly: "20" },
      { name: "Efficient model", purchaseCost: "850", powerWatts: "90", hoursPerDay: "4", maintenanceYearly: "20" },
    ], { minRows: 2, maxRows: 4 }),
    tariffInput(),
    countInput("years", "Ownership period (years)", "10", undefined, { min: 1, max: 30 }),
  ],
  formula: "Lifetime cost = purchase cost + [(W ÷ 1,000 × hours × 365.25 × tariff) + maintenance] × years",
  explain: "Each appliance is compared on the same usage pattern and ownership period. Annual operating cost includes electricity and the recurring maintenance amount you enter. Break-even compares a higher purchase price with the annual operating saving it buys.",
  example: { title: "Standard versus efficient model", steps: ["The standard example uses about 219.15 kWh/year; the efficient example uses about 131.49 kWh/year.", "At 0.18/kWh plus 20 maintenance, annual operating costs are about 59.45 and 43.67.", "The 250 price difference divided by about 15.78 annual savings gives a break-even near 15.8 years."], result: "Over a 10-year illustration the cheaper-to-buy standard model has the lower lifetime cost." },
  howTo: ["Add two to four competing models or usage scenarios.", "Use purchase prices and maintenance figures from real quotes.", "Enter measured or EnergyGuide-informed average power where possible.", "Read both lifetime cost and break-even; the cheapest purchase is not always cheapest to own."],
  sections: [
    ["Energy labels and real usage", "Annual label figures are standardized for comparison, but your usage may differ. If the label gives kWh per year, convert it to an average watt input or adjust hours so the annual energy matches your expected use."],
    ["What break-even does not include", "The simple payback ignores financing, resale value, reliability differences, repair risk and performance or feature differences. A model that never pays back on energy may still be preferable for non-energy reasons."],
  ],
  faq: [["Can I compare appliances with different capabilities?", "You can, but the result is only a cost comparison. Capacity, performance, noise, size and features may make two products non-equivalent."], ["Why is the efficient model not always the winner?", "Efficiency savings may be too small or the ownership period too short to recover a higher purchase price. The table makes that trade-off explicit."]],
  related: ["electricity-bill", "kwh-consumption", "led-energy-savings", "standby-power-cost"],
  references: [link("https://www.pubs.ext.vt.edu/2901/2901-9014/2901-9014.html", "Virginia Cooperative Extension: estimating appliance energy use"), link("https://www.energy.gov/sites/default/files/2022-08/energy-saver-guide-2022.pdf", "Energy.gov Energy Saver guide: EnergyGuide labels and appliance operating costs")],
  disclaimer: "A cost-of-ownership scenario, not a product recommendation or financial advice. Prices, reliability, usage and electricity tariffs are user assumptions.",
});

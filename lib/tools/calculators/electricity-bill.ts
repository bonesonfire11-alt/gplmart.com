import { defineTool, link, rows, textField } from "./define";
import { applianceRowsHelp, daysPerWeekInput, hoursPerDayInput, powerInput, powerUnitSelect, tariffInput } from "./energy-inputs";
import { countInput, currencyInput, moneyInput, percentInput } from "./shared";

export const electricityBillCalculator = defineTool({
  id: "electricity-bill",
  category: "energy",
  title: "Electricity Bill Calculator",
  shortTitle: "Electricity bill",
  description: "Estimate an electricity bill from multiple appliances, daily use, tariff, fixed charges and taxes, with an appliance-wise breakdown.",
  keywords: ["electricity bill calculator", "electric bill estimator", "appliance electricity cost calculator", "monthly electricity bill calculator", "home energy bill calculator"],
  icon: "zap",
  popular: true,
  inputs: [
    currencyInput(),
    rows("appliances", "Appliances", "Appliance", [
      textField("name", "Appliance"),
      powerInput("power", "Power draw", "100", { help: applianceRowsHelp }),
      powerUnitSelect(),
      hoursPerDayInput("hoursPerDay", "5"),
      daysPerWeekInput("7"),
      countInput("quantity", "Identical appliances", "1", undefined, { min: 1 }),
    ], [
      { name: "Refrigerator", power: "150", powerUnit: "w", hoursPerDay: "24", daysPerWeek: "7", quantity: "1" },
      { name: "Television", power: "100", powerUnit: "w", hoursPerDay: "5", daysPerWeek: "7", quantity: "1" },
      { name: "Washing machine", power: "500", powerUnit: "w", hoursPerDay: "1", daysPerWeek: "4", quantity: "1" },
    ], { maxRows: 15 }),
    tariffInput(),
    moneyInput("fixedMonthly", "Fixed charge per month", "10", "Editable illustrative value. Enter the fixed or standing charge from your bill."),
    percentInput("taxPct", "Taxes and surcharges (%)", "5", "Applied to the entered energy and fixed charges. Replace it with the effective percentage on your bill."),
  ],
  formula: "Appliance kWh/day = power (kW) × hours/day × days/week ÷ 7 × quantity; bill = Σ(kWh × tariff) + fixed charges + taxes",
  explain: "Each appliance row is converted to kilowatts and averaged across the week. Daily energy is scaled by 30.4375 days for a monthly estimate and 365.25 days for a year. The appliance breakdown uses energy charges before fixed fees and taxes.",
  example: { title: "Refrigerator, television and washer", steps: ["A 150 W refrigerator averaged over 24 hours uses 3.6 kWh/day.", "A 100 W television for 5 hours uses 0.5 kWh/day; the washer example adds about 0.286 kWh/day.", "At the editable 0.18/kWh example rate, monthly energy cost is about 24.03 before fixed charges and tax."], result: "The illustrated monthly total is about 35.73 including a 10 fixed charge and 5% tax." },
  howTo: ["Add one row for each appliance or group of identical appliances.", "Use watts or kilowatts exactly as printed on the label; select the matching unit.", "For cycling appliances, enter measured average power or realistic running hours.", "Replace the example tariff, fixed charge and tax with the figures on your own bill."],
  sections: [
    ["Why the bill is more than appliance energy", "Many bills include a fixed service charge, delivery or network charge, taxes and sometimes tiered or time-of-use pricing. This calculator includes a simple fixed charge and percentage tax, but it does not infer demand charges or tier boundaries."],
    ["Rated watts are not always average watts", "A refrigerator compressor cycles, a washing machine changes power through the cycle and a television can draw less than its maximum. A plug-in energy monitor or smart meter history gives a better input than the largest number on the label."],
  ],
  faq: [["Does this include every utility charge?", "No. It models energy, one fixed monthly charge and one percentage tax. Demand charges, tiered rates and time-of-use windows need the tariff details from your utility."], ["Can I mix watts and kilowatts?", "Yes. Each row has its own unit selector, and the calculation converts every row to kilowatt-hours consistently."]],
  related: ["kwh-consumption", "time-of-use-cost", "standby-power-cost", "appliance-cost-comparison"],
  references: [link("https://www.pubs.ext.vt.edu/2901/2901-9014/2901-9014.html", "Virginia Cooperative Extension: estimating appliance energy use"), link("https://www.eia.gov/energyexplained/electricity/measuring-electricity.php", "EIA: measuring electricity")],
  disclaimer: "An editable estimate, not a utility bill prediction. Tariff structures, taxes, metered consumption and billing periods vary by utility.",
});

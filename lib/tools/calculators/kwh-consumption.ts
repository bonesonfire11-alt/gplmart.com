import { defineTool, link, select } from "./define";
import { hoursPerDayInput, powerInput, powerUnitSelect, tariffInput } from "./energy-inputs";
import { currencyInput, moneyInput, percentInput } from "./shared";

export const kwhConsumptionCalculator = defineTool({
  id: "kwh-consumption",
  category: "energy",
  title: "kWh Consumption Calculator",
  shortTitle: "kWh consumption",
  description: "Convert watts, kilowatts or amps and volts into kilowatt-hours over any period, with daily, monthly, annual and optional cost equivalents.",
  keywords: ["kwh consumption calculator", "watts to kwh calculator", "power consumption calculator", "amps to kwh calculator", "kilowatt hour calculator"],
  icon: "sigma",
  inputs: [
    currencyInput(),
    select("inputMode", "Start from", [["power", "Watts or kilowatts"], ["amps", "Amps and volts"]]),
    powerInput("power", "Power draw", "1500", { visibleWhen: { inputId: "inputMode", equals: "power" } }),
    powerUnitSelect("powerUnit", { visibleWhen: { inputId: "inputMode", equals: "power" } }),
    moneyInput("amps", "Current draw (amps)", "12.5", undefined, { visibleWhen: { inputId: "inputMode", equals: "amps" }, step: 0.1 }),
    moneyInput("volts", "Voltage", "120", undefined, { visibleWhen: { inputId: "inputMode", equals: "amps" }, step: 1 }),
    percentInput("powerFactorPct", "Power factor (%)", "100", "Use 100% for a resistive load or when unknown. Motors and some electronics may be lower.", { visibleWhen: { inputId: "inputMode", equals: "amps" }, min: 1 }),
    hoursPerDayInput("hoursPerDay", "5"),
    moneyInput("days", "Number of days", "30", undefined, { min: 1, max: 3650, step: 1 }),
    tariffInput(),
  ],
  formula: "kWh = watts × hours ÷ 1,000; watts = amps × volts × power factor",
  explain: "A kilowatt-hour is energy: one kilowatt flowing for one hour. This page converts one load profile into total and average energy. It is intentionally different from the bill calculator, which combines several appliances with fixed charges and taxes.",
  example: { title: "1,500 W for 5 hours over 30 days", steps: ["1,500 W is 1.5 kW.", "1.5 × 5 × 30 = 225 kWh over the period.", "At the editable 0.18/kWh example price, the energy cost is 40.50."], result: "The same pattern averages 7.5 kWh/day, about 228.28 kWh/month and 2,739.38 kWh/year." },
  howTo: ["Choose watts/kilowatts when the power rating is known, or amps and volts when it is not.", "Enter hours per day and the number of days in the measurement period.", "Use average measured power for a cycling appliance.", "Set the electricity price to zero if you only need energy."],
  sections: [
    ["Power and energy are not the same", "Watts measure power at an instant. Kilowatt-hours measure accumulated energy. Confusing the two is the most common reason electricity calculations are wrong by a factor of time."],
    ["Amps alone do not determine energy", "You also need voltage and, for many AC loads, power factor. A nameplate current can be a maximum rather than typical draw, so measured energy remains the better source."],
  ],
  faq: [["Why is my monthly equivalent different from the period total?", "The monthly equivalent annualizes the average daily use. The period total uses exactly the number of days you entered."], ["Can this convert kWh back to watts?", "Indirectly: average power in watts is kWh × 1,000 ÷ hours. This page starts from power and calculates kWh."]],
  related: ["electricity-bill", "appliance-cost-comparison", "ac-electricity-cost", "standby-power-cost"],
  references: [link("https://www.eia.gov/energyexplained/electricity/measuring-electricity.php", "EIA: measuring electricity"), link("https://www.pubs.ext.vt.edu/2901/2901-9014/2901-9014.html", "Virginia Cooperative Extension: estimating appliance energy use")],
  disclaimer: "An energy conversion and estimate. Metered consumption and the utility tariff control the actual bill.",
});

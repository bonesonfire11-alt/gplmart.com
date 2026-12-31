import { defineTool, link } from "./define";
import { daysPerWeekInput, editablePercent, hoursPerDayInput, powerInput, powerUnitSelect, tariffInput } from "./energy-inputs";
import { currencyInput, moneyInput } from "./shared";

export const heaterElectricityCostCalculator = defineTool({
  id: "heater-electricity-cost",
  category: "energy",
  title: "Heater Electricity Cost Calculator",
  shortTitle: "Heater cost",
  description: "Calculate electric heater running cost per hour, month and heating season using rated power, realistic duty cycle, usage hours and your own electricity tariff.",
  keywords: ["heater electricity cost calculator", "space heater cost calculator", "electric heater running cost", "cost to run a 1500 watt heater", "monthly space heater cost"],
  icon: "zap",
  popular: true,
  inputs: [
    currencyInput(),
    powerInput("ratedPower", "Rated heater power", "1500", { help: "Use the setting you actually run. Many portable heaters have lower settings as well as 1,500 W." }),
    powerUnitSelect(),
    hoursPerDayInput("hoursPerDay", "6", "Hours switched on per day"),
    daysPerWeekInput("7"),
    editablePercent("dutyCyclePct", "Duty cycle (%)", "80", "Share of switched-on time the heating element is actively drawing rated power. Use 100% only for continuous full-power operation."),
    moneyInput("seasonMonths", "Heating months per year", "5", "Months with this usage pattern.", { min: 0.5, max: 12, step: 0.5 }),
    tariffInput(),
  ],
  formula: "Active-month cost = rated kW × duty cycle × hours/day × days/week ÷ 7 × 30.4375 × electricity price",
  explain: "Resistance heaters convert nearly all incoming electricity into heat at the point of use, but a thermostat or lower setting can reduce average draw. The calculation separates the nameplate rated power from the average power implied by your duty-cycle input.",
  example: { title: "1,500 W heater for 6 hours at 80% duty", steps: ["1.5 kW × 80% is an average of 1.2 kW.", "1.2 × 6 hours is 7.2 kWh/day, about 219.15 kWh in an average month.", "At 0.18/kWh, the illustrated active-month cost is about 39.45."], result: "Five heating months at the same pattern cost about 197.24 in this example." },
  howTo: ["Enter the heat setting you use, not only the maximum printed on the box.", "Estimate how much of the switched-on time the element is active.", "Set seasonal months to reflect your climate.", "Use your own bill rate because electricity prices vary widely."],
  sections: [
    ["Why heater type does not change the basic cost", "Ceramic, oil-filled, fan and infrared resistance heaters cost the same at the same wattage and duty cycle. They can feel different because they distribute heat differently, but the energy arithmetic is the same."],
    ["Use heat safely", "Cost is only one part of heater use. Keep combustible materials away, use suitable outlets, never use damaged cords and follow the heater manufacturer's instructions. This calculator does not assess installation or fire safety."],
  ],
  faq: [["Is a 1,500 W heater always drawing 1,500 W?", "Not necessarily. Thermostats cycle the element, and lower settings draw less. That is why the duty-cycle input is editable."], ["Is electric resistance heat efficient?", "Nearly all electricity becomes heat in the room, but electricity can still be an expensive heat source. A heat pump can deliver more heat per kWh because it moves heat rather than generating it directly."]],
  related: ["ac-electricity-cost", "heat-pump-operating-cost", "kwh-consumption", "electricity-bill"],
  references: [link("https://www.energy.gov/home-heating", "Energy.gov: home heating"), link("https://www.cpsc.gov/Safety-Education/Safety-Guides/Home/Seven-Highly-Effective-Portable-Heater-Safety-Habits", "US CPSC: portable electric heater safety")],
  disclaimer: "An operating-cost estimate only, not heating-system design or safety advice. Keep heaters away from combustible materials and follow manufacturer instructions.",
});

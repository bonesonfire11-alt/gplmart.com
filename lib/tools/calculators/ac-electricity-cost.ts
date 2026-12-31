import { defineTool, link } from "./define";
import { daysPerWeekInput, editablePercent, hoursPerDayInput, powerInput, powerUnitSelect, tariffInput } from "./energy-inputs";
import { currencyInput, moneyInput } from "./shared";

export const acElectricityCostCalculator = defineTool({
  id: "ac-electricity-cost",
  category: "energy",
  title: "AC Electricity Cost Calculator",
  shortTitle: "AC cost",
  description: "Estimate air-conditioner electricity use and monthly or seasonal cost from rated power, runtime, duty cycle, seasonal use and your editable tariff.",
  keywords: ["ac electricity cost calculator", "air conditioner running cost calculator", "air conditioner power consumption calculator", "monthly ac electricity cost", "central ac cost per hour"],
  icon: "zap",
  popular: true,
  inputs: [
    currencyInput(),
    powerInput("ratedPower", "Rated input power", "3500", { help: "Use the electrical input watts or kilowatts from the nameplate, not the cooling capacity in BTU." }),
    powerUnitSelect(),
    hoursPerDayInput("hoursPerDay", "8", "Hours switched on per day"),
    daysPerWeekInput("7"),
    editablePercent("dutyCyclePct", "Duty cycle (%)", "70", "Share of switched-on time the compressor runs at full power. Lower values represent cycling or inverter part-load operation."),
    moneyInput("seasonMonths", "Cooling months per year", "4", "Months with this usage pattern.", { min: 0.5, max: 12, step: 0.5 }),
    tariffInput(),
  ],
  formula: "Average kW = rated kW × duty cycle; monthly kWh = average kW × hours/day × days/week ÷ 7 × 30.4375",
  explain: "Rated power is the electrical draw while the unit is actively cooling. The duty cycle converts that rated draw into an average over the hours the AC is switched on. Seasonal cost multiplies the active-month cost by the number of cooling months entered.",
  example: { title: "3,500 W system, 8 hours a day at 70% duty", steps: ["Rated input is 3.5 kW; at 70% duty the average is 2.45 kW.", "2.45 × 8 hours is 19.6 kWh/day, or about 596.5 kWh in an average month.", "At the editable 0.18/kWh example rate, that is about 107.38 per active month."], result: "Across four cooling months, the illustrated annual cost is about 429.50." },
  howTo: ["Find electrical input power, not cooling capacity, on the unit or manual.", "Enter how long the AC is switched on, then estimate how much of that time it is working hard.", "Use fewer than 12 months if cooling is seasonal.", "Replace the example electricity rate with your tariff."],
  sections: [
    ["Rated power and actual consumption are different", "A fixed-speed compressor cycles off when the thermostat is satisfied. An inverter unit slows down rather than switching fully off. Both behaviors mean rated power is not continuous average power."],
    ["What changes the duty cycle", "Outdoor temperature, thermostat setting, room size, insulation, air leakage, sunlight, filter condition and correct sizing all affect compressor runtime. A low duty estimate can be just as wrong as assuming 100%."],
  ],
  faq: [["Can I enter BTU or SEER here?", "This page uses electrical input power. If only cooling capacity and efficiency are available, convert them using the manufacturer's specification before entering watts."], ["Does starting surge affect the bill?", "Starting surge affects electrical demand for seconds, not energy use materially. It matters for circuit and generator sizing, which this calculator does not assess."]],
  related: ["heater-electricity-cost", "heat-pump-operating-cost", "kwh-consumption", "electricity-bill"],
  references: [link("https://www.energy.gov/home-cooling", "Energy.gov: home cooling"), link("https://www.eia.gov/energyexplained/use-of-energy/homes.php", "EIA: energy use in homes")],
  disclaimer: "An operating-cost estimate only. It is not cooling-load sizing, electrical design or a safety assessment. Real consumption depends on weather, installation, controls and equipment condition.",
});

import { defineTool, link, select } from "./define";
import { fuelPriceInput, hoursPerDayInput } from "./energy-inputs";
import { currencyInput, moneyInput, percentInput } from "./shared";

export const generatorFuelCostCalculator = defineTool({
  id: "generator-fuel-cost",
  category: "energy",
  title: "Generator Fuel Cost Calculator",
  shortTitle: "Generator fuel",
  description: "Estimate generator fuel use, outage cost, cost per kWh and runtime from fuel on hand using editable no-load and full-load consumption figures.",
  keywords: ["generator fuel cost calculator", "generator fuel consumption calculator", "how much fuel does a generator use", "generator cost per hour", "generator gas usage calculator"],
  icon: "zap",
  inputs: [
    currencyInput(),
    moneyInput("ratedKw", "Rated running power (kW)", "7.5", "Use running watts divided by 1,000, not starting or surge watts.", { min: 0, step: 0.1 }),
    percentInput("loadPct", "Average load (%)", "50", "Average electrical load as a share of rated running power.", { min: 0 }),
    select("fuelType", "Fuel type", [["gasoline", "Gasoline (gal)"], ["diesel", "Diesel (gal)"], ["propane", "Propane (gal)"], ["natural-gas", "Natural gas (ft³)"]]),
    moneyInput("noLoadFuel", "No-load fuel use per hour", "0.2", "Editable illustrative figure in the selected fuel unit. Use the manual for your generator when available.", { step: 0.01 }),
    moneyInput("fullLoadFuel", "Full-load fuel use per hour", "1.1", "Editable illustrative figure in the selected fuel unit. Consumption is interpolated linearly between no-load and full-load.", { step: 0.01 }),
    fuelPriceInput("fuelPrice", "Fuel price per unit", "3.5"),
    hoursPerDayInput("hoursPerDay", "8", "Run hours per day"),
    moneyInput("days", "Number of days", "3", undefined, { min: 0, step: 1 }),
    moneyInput("fuelOnHand", "Fuel on hand (optional)", "10", "Enter zero to skip runtime from stored fuel. Use the selected fuel unit.", { step: 0.1 }),
  ],
  formula: "Fuel/hour = no-load rate + (full-load rate − no-load rate) × load fraction",
  explain: "Generator engines consume some fuel even at light load, then consumption rises with output. Rather than hiding universal coefficients, this calculator uses the no-load and full-load figures you enter and interpolates between them.",
  example: { title: "7.5 kW generator at half load", steps: ["With editable endpoints 0.2 and 1.1 units/hour, half-load consumption is 0.2 + (1.1 − 0.2) × 0.5 = 0.65/hour.", "Over 8 hours for 3 days it uses 15.6 units of fuel.", "At 3.50 per unit, illustrated fuel cost is 54.60."], result: "The example generates 90 kWh, so fuel alone costs about 0.607 per kWh." },
  howTo: ["Enter rated running power and the average load you expect.", "Use the generator manual's consumption at no-load or low load and full load where available.", "Select the fuel type so units are labeled correctly.", "Enter run hours, days and the local fuel price."],
  sections: [
    ["Why generator electricity is expensive", "Small engines convert only part of fuel energy into electricity. At light load the fixed fuel needed to keep the engine running is spread across fewer kWh, raising cost per kWh."],
    ["Fuel storage and safety", "Use fresh fuel, safe approved containers and enough ventilation. Never run a generator indoors, in a garage or near windows, and never refuel a hot engine. This calculator does not cover transfer switches or installation."],
  ],
  faq: [["Why not use one universal gallons-per-kWh rate?", "Consumption varies substantially by engine, fuel, load and design. Editable endpoint figures make the assumption visible instead of pretending one rate is universal."], ["Does starting wattage matter here?", "No. Starting or surge watts matter for whether appliances start, not directly for fuel energy. Use average running load for consumption."]],
  related: ["battery-runtime", "kwh-consumption", "time-of-use-cost", "electricity-bill"],
  references: [link("https://www.cdc.gov/carbon-monoxide/factsheets/generator-safety-fact-sheet.html", "CDC: generator carbon monoxide safety"), link("https://www.energy.gov/ceser/articles/doe-prepares-hurricane-season-and-so-can-you", "Energy.gov: outage and generator safety preparation")],
  disclaimer: "A fuel-consumption estimate from editable inputs, not generator sizing or installation guidance. Follow manufacturer, fire-safety and carbon-monoxide safety instructions.",
});

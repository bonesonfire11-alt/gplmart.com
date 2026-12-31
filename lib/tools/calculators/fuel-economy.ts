import { defineTool, link } from "./define";
import { autoPriceInput, distanceUnitSelect, fuelPriceUnitSelect, fuelUnitSelect } from "./auto-inputs";
import { currencyInput, moneyInput } from "./shared";

export const fuelEconomyCalculator = defineTool({
  id: "fuel-economy",
  category: "automotive",
  title: "Fuel Economy Calculator",
  shortTitle: "Fuel economy",
  description: "Calculate MPG (US and imperial), L/100 km, km/L, total fuel cost and cost per mile or kilometer from distance traveled and fuel used.",
  keywords: ["fuel economy calculator", "mpg calculator", "gas mileage calculator", "l/100km calculator", "cost per mile fuel calculator"],
  icon: "gauge",
  inputs: [
    currencyInput(),
    moneyInput("distance", "Distance traveled", "320", undefined, { min: 0, step: 1 }),
    distanceUnitSelect(),
    moneyInput("fuelUsed", "Fuel used", "10", undefined, { min: 0, step: 0.01 }),
    fuelUnitSelect(),
    autoPriceInput("fuelPrice", "Fuel price", "3.5"),
    fuelPriceUnitSelect(),
  ],
  formula: "L/100 km = liters ÷ kilometers × 100; MPG = miles ÷ gallons; km/L = kilometers ÷ liters",
  explain: "The calculation normalizes distance to kilometers and fuel to liters, then reports every common economy unit. US and imperial MPG remain separate because the gallon sizes differ.",
  example: { title: "320 miles on 10 US gallons", steps: ["320 ÷ 10 = 32 US MPG.", "Ten US gallons are 37.854 L and 320 miles are 514.99 km.", "37.854 ÷ 514.99 × 100 = 7.35 L/100 km."], result: "That is about 38.43 imperial MPG or 13.6 km/L; at 3.50/US gal, fuel cost is 35.00 and about 0.109 per mile." },
  howTo: ["Fill the tank, drive, then fill it again and record distance plus fuel added.", "Select the exact distance and fuel units.", "Enter fuel price and its unit for cost per distance.", "Repeat over several tanks for a more stable real-world estimate."],
  sections: [
    ["Full-tank measurement has limitations", "Pump shutoff differences, odometer error, tire size, weather and route mix affect the result. A single short trip is noisy; several tanks give a better average."],
    ["Higher MPG is not always lower cost", "Fuel price, vehicle purchase cost, maintenance and driving distance determine the financial effect. Use the fuel-cost or ownership-cost calculator to put the economy figure in context."],
  ],
  faq: [["Why is imperial MPG higher than US MPG?", "An imperial gallon is larger than a US gallon, so the same vehicle travels more miles per imperial gallon even though its actual fuel consumption is unchanged."], ["Which number is better for comparing vehicles?", "Use the same unit for both vehicles. L/100 km moves downward as efficiency improves, while MPG and km/L move upward."]],
  related: ["fuel-cost", "car-ownership-cost", "ev-vs-petrol-cost", "car-depreciation"],
  references: [link("https://www.fueleconomy.gov/feg/calculator/fuelcalculator.jsp", "FuelEconomy.gov fuel calculator"), link("https://www.nist.gov/pml/special-publication-811", "NIST unit conversion guide")],
  disclaimer: "A unit conversion and cost estimate. It does not certify official fuel-economy ratings or predict consumption for a future route.",
});

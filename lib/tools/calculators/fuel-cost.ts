import { defineTool, link, select } from "./define";
import { autoMoneyInput, autoPriceInput, distanceUnitSelect, economyUnitSelect, fuelPriceUnitSelect } from "./auto-inputs";
import { countInput, currencyInput, moneyInput } from "./shared";

export const fuelCostCalculator = defineTool({
  id: "fuel-cost",
  category: "automotive",
  title: "Fuel Cost Calculator",
  shortTitle: "Fuel cost",
  description: "Estimate trip and annual fuel cost from distance, round-trip setting, MPG or L/100 km, fuel price, passengers, tolls and parking.",
  keywords: ["fuel cost calculator", "trip fuel cost calculator", "gas cost calculator", "road trip cost calculator", "commute fuel cost calculator"],
  icon: "fuel",
  popular: true,
  inputs: [
    currencyInput(),
    moneyInput("distance", "One-way distance", "250", undefined, { min: 0, step: 1 }),
    distanceUnitSelect(),
    select("roundTrip", "Trip type", [["yes", "Round trip"], ["no", "One way"]]),
    moneyInput("economy", "Fuel economy", "30", undefined, { min: 0, step: 0.1 }),
    economyUnitSelect(),
    autoPriceInput("fuelPrice", "Fuel price", "3.5"),
    fuelPriceUnitSelect(),
    countInput("passengers", "People sharing the cost", "2", undefined, { min: 1, max: 9 }),
    autoMoneyInput("tolls", "Tolls per trip", "20"),
    autoMoneyInput("parking", "Parking per trip", "10"),
    moneyInput("tripsPerYear", "Trips per year", "12", "Enter one for a single trip, or the number of repeated trips for an annual estimate.", { min: 0, step: 1 }),
  ],
  formula: "Fuel used = distance × consumption; trip cost = fuel used × fuel price + tolls + parking; cost per passenger = total ÷ passengers",
  explain: "Distance is converted through kilometers and fuel economy through liters per 100 km, so MPG, imperial MPG, L/100 km and km/L cannot be silently mixed. Fuel price is likewise converted per liter while preserving the distinction between US and imperial gallons.",
  example: { title: "250 miles each way at 30 US MPG", steps: ["A round trip is 500 miles. At 30 US MPG it uses 16.67 US gallons.", "At the editable 3.50/US gal example price, fuel costs 58.33.", "Adding 20 tolls and 10 parking gives 88.33 for the trip."], result: "Split between two people the illustrated cost is 44.17 each; twelve repeated trips cost about 1,060 per year." },
  howTo: ["Enter one-way distance and choose whether the trip is round trip.", "Select the exact fuel economy and fuel price units.", "Add tolls and parking once per trip, not per passenger.", "Enter repeated trips per year for commuting or regular travel."],
  sections: [
    ["Fuel is not the whole driving cost", "Tolls, parking, maintenance, tires, depreciation and time can rival fuel on some journeys. This page includes tolls and parking because they are direct trip costs, but it is not a full ownership-cost model."],
    ["Real economy changes with conditions", "Cold starts, speed, traffic, cargo, roof racks, terrain, weather and air conditioning can increase consumption. Use the scenario table rather than treating the center estimate as exact."],
  ],
  faq: [["Are US and imperial MPG both supported?", "Yes. They are different because a US gallon is 3.785 L and an imperial gallon is 4.546 L. The result labels remain distinct."], ["Can I use it for a commute?", "Yes. Enter the one-way commute, choose round trip and set the number of commuting round trips per year."]],
  related: ["fuel-economy", "car-ownership-cost", "ev-vs-petrol-cost", "car-depreciation"],
  references: [link("https://afdc.energy.gov/conserve/driving-behavior", "US DOE AFDC: efficient driving behavior"), link("https://www.eia.gov/petroleum/gasdiesel/", "US EIA gasoline and diesel information")],
  disclaimer: "A trip-cost estimate from editable assumptions. Actual fuel use, tolls, parking and prices vary by route, vehicle and conditions.",
});

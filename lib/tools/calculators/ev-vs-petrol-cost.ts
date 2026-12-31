import { defineTool, link } from "./define";
import { autoMoneyInput, autoPriceInput, distanceUnitSelect, economyUnitSelect, evEfficiencyUnitSelect, fuelPriceUnitSelect } from "./auto-inputs";
import { editablePercent } from "./energy-inputs";
import { currencyInput, moneyInput } from "./shared";

export const evVsPetrolCostCalculator = defineTool({
  id: "ev-vs-petrol-cost",
  category: "automotive",
  title: "EV vs Petrol/Diesel Cost Calculator",
  shortTitle: "EV vs fuel cost",
  description: "Compare EV and petrol or diesel operating costs, maintenance assumptions, annual and multi-year totals, break-even time and break-even distance.",
  keywords: ["ev vs petrol cost calculator", "ev vs gas cost calculator", "electric vs diesel car cost comparison", "ev break even calculator", "ev fuel savings calculator"],
  icon: "scale",
  popular: true,
  inputs: [
    currencyInput(),
    moneyInput("annualDistance", "Annual driving distance", "12000", undefined, { min: 0, step: 500 }),
    distanceUnitSelect(),
    moneyInput("evEfficiency", "EV driving efficiency", "3.5", "Use battery-side efficiency measured while driving.", { step: 0.1 }),
    evEfficiencyUnitSelect(),
    autoPriceInput("electricityRate", "Electricity price per kWh", "0.16"),
    editablePercent("chargingEfficiencyPct", "Charging efficiency (%)", "90", "Wall-to-battery efficiency. Do not apply it again if the efficiency input already includes charging losses.", { min: 1 }),
    moneyInput("fuelEconomy", "Petrol/diesel fuel economy", "30", undefined, { step: 0.1 }),
    economyUnitSelect(),
    autoPriceInput("fuelPrice", "Fuel price", "3.5"),
    fuelPriceUnitSelect(),
    autoMoneyInput("evMaintenanceYearly", "EV maintenance per year", "400"),
    autoMoneyInput("fuelMaintenanceYearly", "Petrol/diesel maintenance per year", "800"),
    autoMoneyInput("priceDifference", "EV purchase price minus fuel vehicle price", "8000", "Enter zero if the EV is not more expensive, or a negative value if it is cheaper.", { min: -1000000 }),
  ],
  formula: "EV cost = distance × kWh/distance ÷ charging efficiency × electricity price; fuel cost = distance × fuel/distance × fuel price",
  explain: "Both vehicles are normalized to the same annual distance. Maintenance is added separately, and the purchase-price difference is divided by annual operating savings to estimate break-even. Multi-year rows include that upfront price difference once.",
  example: { title: "12,000 miles per year", steps: ["At 3.5 mi/kWh and 90% charging efficiency, the example EV uses roughly 3,810 kWh from the wall each year.", "At 30 US MPG, the fuel vehicle uses about 400 US gallons per year.", "With the editable example prices and maintenance assumptions, annual operating saving is roughly 1,190."], result: "An 8,000 price difference takes about 6.7 years, or roughly 81,000 miles, to recover in this simplified illustration." },
  howTo: ["Enter annual distance and choose miles or kilometers.", "Use EV efficiency while driving, plus wall-to-battery charging efficiency.", "Enter fuel economy and fuel price in the units you actually use.", "Adjust maintenance and purchase-price difference to match the vehicles compared."],
  sections: [
    ["Charging location can dominate EV cost", "Home off-peak electricity and public fast charging can differ several-fold. Use a blended or scenario rate that reflects where you expect to charge."],
    ["Operating cost is not total ownership cost", "Depreciation, financing, insurance, incentives, taxes, charger installation, tires and resale value can be as important as energy. Use the ownership-cost calculator for a broader editable model."],
  ],
  faq: [["Does this work for diesel as well as petrol?", "Yes. The fuel arithmetic is the same; enter diesel economy and price in the correct units."], ["What if the EV is cheaper to buy?", "Enter zero or a negative price difference. If it also costs less to operate, the break-even period is immediate in this simplified model."]],
  related: ["car-ownership-cost", "ev-charging-cost", "fuel-cost", "fuel-economy"],
  references: [link("https://afdc.energy.gov/fuels/electricity-benefits", "US DOE AFDC: electric vehicle benefits and efficiency"), link("https://afdc.energy.gov/vehicles/electric.html", "US DOE AFDC: electric vehicles")],
  disclaimer: "A simplified scenario, not a purchase recommendation or financial advice. Prices, incentives, depreciation, financing, insurance and real-world efficiency vary.",
});

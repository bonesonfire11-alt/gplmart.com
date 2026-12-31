import { defineTool, link, select } from "./define";
import { autoMoneyInput, autoPriceInput, distanceUnitSelect, economyUnitSelect, evEfficiencyUnitSelect, fuelPriceUnitSelect } from "./auto-inputs";
import { editablePercent } from "./energy-inputs";
import { countInput, currencyInput, moneyInput, percentInput } from "./shared";

const fuelInputsVisible = { inputId: "vehicleType", equals: ["petrol", "diesel"] };
const electricInputsVisible = { inputId: "vehicleType", equals: "electric" };

export const carOwnershipCostCalculator = defineTool({
  id: "car-ownership-cost",
  category: "automotive",
  title: "Car Ownership Cost Calculator",
  shortTitle: "Ownership cost",
  description: "Estimate total cost of car ownership from depreciation, financing, fuel or electricity, insurance, maintenance, registration and annual mileage.",
  keywords: ["car ownership cost calculator", "total cost of owning a car", "true cost to own calculator", "cost per mile to own a car", "vehicle ownership cost breakdown"],
  icon: "car",
  popular: true,
  inputs: [
    currencyInput(),
    autoMoneyInput("purchasePrice", "Purchase price", "35000"),
    editablePercent("depreciationPct", "Depreciation per year (%)", "15", "Applied to the remaining value each year. Replace it with vehicle-specific research where available."),
    countInput("ownershipYears", "Ownership duration (years)", "5", undefined, { min: 1, max: 20 }),
    moneyInput("annualDistance", "Annual distance", "12000", undefined, { min: 1, step: 500 }),
    distanceUnitSelect(),
    select("vehicleType", "Vehicle energy", [["petrol", "Petrol/gasoline"], ["diesel", "Diesel"], ["electric", "Electric"]]),
    moneyInput("fuelEconomy", "Fuel economy", "28", undefined, { min: 0, step: 0.1, visibleWhen: fuelInputsVisible }),
    economyUnitSelect("economyUnit", { visibleWhen: fuelInputsVisible }),
    autoPriceInput("fuelPrice", "Fuel price", "3.5", undefined, { visibleWhen: fuelInputsVisible }),
    fuelPriceUnitSelect({ visibleWhen: fuelInputsVisible }),
    moneyInput("evEfficiency", "EV efficiency", "3.5", undefined, { min: 0, step: 0.1, visibleWhen: electricInputsVisible }),
    evEfficiencyUnitSelect("evEfficiencyUnit", { visibleWhen: electricInputsVisible }),
    autoPriceInput("electricityPrice", "Electricity price per kWh", "0.16", undefined, { visibleWhen: electricInputsVisible }),
    editablePercent("chargingEfficiencyPct", "Charging efficiency (%)", "90", undefined, { min: 1, visibleWhen: electricInputsVisible }),
    autoMoneyInput("downPayment", "Down payment", "5000"),
    percentInput("loanAprPct", "Loan APR (%)", "6.5", "Enter zero for a cash purchase."),
    countInput("loanTermMonths", "Loan term (months)", "60", undefined, { min: 1, max: 120 }),
    autoMoneyInput("insuranceYearly", "Insurance per year", "1800"),
    autoMoneyInput("maintenanceYearly", "Maintenance, repairs and tires per year", "1200"),
    autoMoneyInput("registrationYearly", "Registration and annual taxes per year", "300"),
  ],
  formula: "Total cost = depreciation + loan interest + energy + insurance + maintenance + registration over the ownership period",
  explain: "Depreciation is treated as the vehicle cost because the purchase price is partly recovered in the end value. The down payment changes the amount financed but is not counted as an additional cost. Financing interest is counted only during the ownership period.",
  example: { title: "35,000 petrol car kept for five years", steps: ["At 15% annual depreciation, the example car is worth about 15,520 after five years, a loss of about 19,480.", "A 30,000 loan at 6.5% for 60 months costs roughly 5,220 in interest.", "Fuel, insurance, maintenance and registration dominate the remaining cost."], result: "The illustrated five-year ownership cost is roughly 49,000 before personal differences in insurance, maintenance and resale." },
  howTo: ["Enter purchase price, ownership period and a depreciation assumption.", "Choose petrol, diesel or electric and use the matching energy inputs.", "Add financing details; use zero APR for a cash purchase.", "Enter your own insurance, maintenance, registration and annual distance."],
  sections: [
    ["Depreciation is often the largest cost", "A car can feel inexpensive because the payment is low while losing substantial value. The schedule separates depreciation from cash operating costs so that trade-off is visible."],
    ["The result is comparative, not predictive", "Use it to test which assumptions matter. A small change in resale value, insurance or annual mileage can outweigh a small difference in fuel economy."],
  ],
  faq: [["Why is the purchase price not added in full?", "Because part of it is recovered when the car is sold. Depreciation, the difference between purchase price and end value, is the ownership cost."], ["Does financing include principal payments?", "Principal is the purchase price itself, not an extra cost. Only loan interest is counted as financing cost."]],
  related: ["car-depreciation", "car-loan", "fuel-cost", "ev-vs-petrol-cost"],
  references: [link("https://www.aaa.com/autorepair/drivingcosts", "AAA: vehicle ownership cost methodology"), link("https://www.consumerfinance.gov/consumer-tools/auto-loans/", "CFPB auto loan resources")],
  disclaimer: "A transparent user-input model, not a vehicle-database valuation or financial advice. Actual resale value, insurance, taxes, maintenance and financing vary.",
});

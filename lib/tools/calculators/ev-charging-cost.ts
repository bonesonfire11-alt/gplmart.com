import { defineTool, link } from "./define";
import { autoMoneyInput, autoPriceInput, evEfficiencyUnitSelect } from "./auto-inputs";
import { editablePercent, kwhInput } from "./energy-inputs";
import { currencyInput, moneyInput } from "./shared";

export const evChargingCostCalculator = defineTool({
  id: "ev-charging-cost",
  category: "automotive",
  title: "EV Charging Cost Calculator",
  shortTitle: "EV charging cost",
  description: "Calculate EV charging session cost, home versus public charging, charging losses, range added and cost per mile or kilometer from battery state of charge.",
  keywords: ["ev charging cost calculator", "electric car charging cost calculator", "cost to charge an ev", "home vs public ev charging cost", "ev cost per mile calculator"],
  icon: "plug",
  popular: true,
  inputs: [
    currencyInput(),
    kwhInput("batteryKwh", "Usable battery capacity (kWh)", "75", "Use usable capacity, not gross pack capacity, where the manufacturer publishes both."),
    editablePercent("startPct", "Starting charge (%)", "20"),
    editablePercent("targetPct", "Target charge (%)", "80"),
    editablePercent("chargingEfficiencyPct", "Charging efficiency (%)", "90", "Share of electricity drawn from the wall that is stored in the battery.", { min: 1 }),
    autoPriceInput("homeRate", "Home electricity price per kWh", "0.16"),
    autoPriceInput("publicRate", "Public charging price per kWh", "0.45"),
    autoMoneyInput("sessionFee", "Public session or connection fee", "0", "Editable per-session fee. Idle, parking and subscription charges are not automatic."),
    moneyInput("evEfficiency", "Vehicle efficiency", "3.5", "Use battery-side driving efficiency from the vehicle when possible.", { min: 0, step: 0.1 }),
    evEfficiencyUnitSelect(),
    editablePercent("homeSharePct", "Share charged at home (%)", "80", "Used for the blended home/public cost."),
  ],
  formula: "Battery energy = capacity × (target − start); wall energy = battery energy ÷ charging efficiency; cost = wall energy × rate + session fee",
  explain: "The state-of-charge change determines energy stored in the battery. Charging losses increase the energy purchased. Home and public sessions are priced separately, then blended using the home-charging share you enter.",
  example: { title: "75 kWh battery from 20% to 80%", steps: ["The battery receives 75 × 60% = 45 kWh.", "At 90% charging efficiency, the wall supplies 50 kWh.", "At 0.16/kWh the home cost is 8.00; at 0.45/kWh plus a zero session fee the public cost is 22.50."], result: "With 80% home charging in the example, the blended session cost is 10.90 before any public session fee." },
  howTo: ["Enter usable battery capacity and the state-of-charge window.", "Set charging efficiency for the session type where possible.", "Use your home tariff and the actual public network price and fees.", "Enter vehicle driving efficiency to see range and cost per distance."],
  sections: [
    ["Battery energy and wall energy differ", "Some electricity becomes heat or runs cooling and electronics during charging. If a vehicle efficiency label already includes charging losses, avoid counting the same loss twice."],
    ["Charging cost is not charging speed", "Cost depends on energy and price. Time depends on charger power, the vehicle's acceptance limit, battery temperature and taper. Use the charging-time calculator for duration."],
  ],
  faq: [["Why is public charging sometimes much more expensive?", "Public networks include equipment, land, payment, demand and service costs, and may add session or idle fees. Enter the exact price structure rather than relying on averages."], ["Should I use gross or usable battery capacity?", "Usable capacity is the better input because state-of-charge percentages usually refer to the portion of the pack the vehicle makes available."]],
  related: ["ev-charging-time", "ev-range", "ev-vs-petrol-cost", "time-of-use-cost"],
  references: [link("https://afdc.energy.gov/fuels/electricity-charging-home", "US DOE AFDC: charging at home"), link("https://www.epa.gov/fueleconomy/text-version-electric-vehicle-label", "US EPA: electric vehicle label and kWh per 100 miles")],
  disclaimer: "An estimate using editable prices and efficiency. Vehicle limitations, network pricing, taxes, session fees and charging losses can change actual cost.",
});

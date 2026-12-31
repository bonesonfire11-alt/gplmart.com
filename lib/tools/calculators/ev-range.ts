import { defineTool, link } from "./define";
import { evEfficiencyUnitSelect } from "./auto-inputs";
import { editablePercent, kwhInput } from "./energy-inputs";
import { moneyInput, percentInput } from "./shared";

export const evRangeCalculator = defineTool({
  id: "ev-range",
  category: "automotive",
  title: "EV Range Calculator",
  shortTitle: "EV range",
  description: "Estimate EV range above a reserve from usable battery capacity, current charge, battery-side efficiency and editable driving-condition adjustments.",
  keywords: ["ev range calculator", "electric car range calculator", "ev range estimator", "how far can my ev go", "ev range with reserve calculator"],
  icon: "gauge",
  popular: true,
  inputs: [
    kwhInput("batteryKwh", "Usable battery capacity (kWh)", "75"),
    editablePercent("currentPct", "Current charge (%)", "80"),
    editablePercent("reservePct", "Reserve to keep (%)", "10", "Energy you do not plan to use before charging again."),
    moneyInput("efficiency", "Vehicle efficiency", "3.5", "Use battery-side driving efficiency, not wall energy including charging losses.", { min: 0, step: 0.1 }),
    evEfficiencyUnitSelect("efficiencyUnit"),
    percentInput("conditionAdjustmentPct", "Harder-condition adjustment (%)", "0", "Increase consumption for cold weather, high speed, hills, cargo or climate control. Enter zero for the base efficiency."),
  ],
  formula: "Range = usable kWh × (current charge − reserve) ÷ consumption per distance",
  explain: "The state-of-charge window determines battery energy available for driving. Vehicle efficiency is normalized to kWh/100 km, then the editable harder-condition adjustment increases consumption. The adjustment is applied to consumption, not directly to the final range.",
  example: { title: "75 kWh usable battery at 80% with a 10% reserve", steps: ["The driving window is 75 × (80% − 10%) = 52.5 kWh.", "At 3.5 mi/kWh, base range is 52.5 × 3.5 = 183.75 miles.", "That is approximately 296 km before condition adjustments."], result: "With the default zero adjustment, the illustrated range above reserve is about 184 miles or 296 km." },
  howTo: ["Enter usable battery capacity and the charge currently shown by the vehicle.", "Choose a reserve you are comfortable keeping.", "Enter efficiency in mi/kWh, km/kWh, kWh/100 mi or kWh/100 km.", "Use the condition adjustment as a scenario, not a precise forecast."],
  sections: [
    ["Why the displayed estimate can be wrong", "Speed, wind, temperature, elevation, tire pressure, cargo, cabin heating or cooling, battery temperature and driving style all alter consumption. The vehicle's guess-o-meter may also learn from recent driving."],
    ["Range above reserve is a planning window", "Keeping a reserve reduces stress and protects against detours, but the appropriate reserve depends on charger density, weather and consequences of running low. This page is not a route planner."],
  ],
  faq: [["Should I use wall-to-wheel efficiency?", "No. Charging losses affect cost, but they do not change how far stored battery energy can drive the vehicle. Use battery-side consumption."], ["Does this replace a route planner?", "No. It does not know elevation, weather, charger locations or traffic. Use it for energy arithmetic and sensitivity testing."]],
  related: ["ev-charging-time", "ev-charging-cost", "ev-vs-petrol-cost", "fuel-economy"],
  references: [link("https://www.epa.gov/greenvehicles/fuel-economy-and-ev-range-testing", "US EPA: fuel economy and EV range testing"), link("https://afdc.energy.gov/vehicles/electric.html", "US DOE AFDC: electric vehicles")],
  disclaimer: "An energy-based estimate, not a route plan or guarantee of reaching a charger. Actual range depends on conditions, vehicle behavior and battery state.",
});

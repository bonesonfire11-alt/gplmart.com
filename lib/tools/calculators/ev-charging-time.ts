import { defineTool, link } from "./define";
import { editablePercent, kwhInput } from "./energy-inputs";
import { moneyInput } from "./shared";

export const evChargingTimeCalculator = defineTool({
  id: "ev-charging-time",
  category: "automotive",
  title: "EV Charging Time Calculator",
  shortTitle: "EV charging time",
  description: "Estimate EV charging duration from usable battery capacity, starting and target charge, charger power, vehicle limit, site limit and charging losses.",
  keywords: ["ev charging time calculator", "how long to charge an electric car", "electric car charging time calculator", "level 2 charging time calculator", "dc fast charging time calculator"],
  icon: "timer",
  popular: true,
  inputs: [
    kwhInput("batteryKwh", "Usable battery capacity (kWh)", "75"),
    editablePercent("startPct", "Starting charge (%)", "20"),
    editablePercent("targetPct", "Target charge (%)", "80"),
    moneyInput("chargerPowerKw", "Charger output (kW)", "150", "Maximum output of the charger, not necessarily what the vehicle accepts.", { min: 0, step: 0.1 }),
    moneyInput("vehicleLimitKw", "Vehicle charging limit (kW)", "250", "Use the vehicle's AC or DC limit for the charger type being modeled.", { min: 0, step: 1 }),
    moneyInput("siteLimitKw", "Available site power limit (optional)", "0", "Enter zero if no additional limit applies. Useful for load-managed home or workplace charging.", { min: 0, step: 0.1 }),
    editablePercent("efficiencyPct", "Charging efficiency (%)", "90", "Share of supply energy stored in the battery.", { min: 1 }),
  ],
  formula: "Time = battery kWh × charge delta ÷ charging efficiency ÷ minimum(charger, vehicle, site) power",
  explain: "The effective power is the lowest of the charger output, vehicle acceptance limit and optional site limit. The calculation assumes that effective power stays constant for the whole session, which is most appropriate as a simplified Level 2 estimate.",
  example: { title: "75 kWh battery from 20% to 80%", steps: ["The battery receives 45 kWh.", "At 90% efficiency, 50 kWh must be drawn from the supply.", "At an effective 150 kW, time is 50 ÷ 150 = 0.333 hours."], result: "The constant-power estimate is about 20 minutes; a real fast-charging session can be longer because power tapers." },
  howTo: ["Enter usable battery capacity and the state-of-charge window.", "Enter the charger's maximum output and the vehicle's acceptance limit for that charging type.", "Add a site power limit when load management or a circuit restricts charging.", "Adjust efficiency for charging losses."],
  sections: [
    ["Why fast charging is not constant", "DC charging follows a vehicle-specific curve: power often peaks at lower battery states and temperatures, then tapers as the battery fills. This calculator does not emulate a manufacturer charging curve."],
    ["AC charging has a different limit", "At home or many workplace chargers, the onboard charger or circuit is usually the bottleneck. Use the AC acceptance limit, not the vehicle's headline DC fast-charging maximum."],
  ],
  faq: [["Why is the real session longer?", "Cold batteries, high state of charge, shared charging stations, thermal conditioning, reduced network output and the vehicle's taper can all lower average power."], ["Can I charge faster than the charger rating?", "No. The result uses the minimum of charger, vehicle and site limits. The vehicle cannot receive more power than the supply provides."]],
  related: ["ev-charging-cost", "ev-range", "time-of-use-cost", "battery-runtime"],
  references: [link("https://afdc.energy.gov/fuels/electricity-charging-home", "US DOE AFDC: EV charging"), link("https://www.energy.gov/cmei/vehicles/articles/fotw-1335-march-25-2024-level-1-and-level-2-ev-charging-expected-account-80", "Energy.gov: EV charging levels and use")],
  disclaimer: "A constant-power estimate only. Actual charging speed depends on vehicle behavior, temperature, state of charge, network limits and charging curves. This is not electrical installation guidance.",
});

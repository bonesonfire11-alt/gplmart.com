import { defineTool, link, select } from "./define";
import { editablePercent, kwhInput } from "./energy-inputs";
import { moneyInput } from "./shared";

export const solarPanelSizingCalculator = defineTool({
  id: "solar-panel-sizing",
  category: "energy",
  title: "Solar Panel Sizing Calculator",
  shortTitle: "Solar sizing",
  description: "Estimate required solar array size, panel count, annual generation and roof area from electricity consumption, peak sun hours, losses and target offset.",
  keywords: ["solar panel sizing calculator", "how many solar panels do i need", "solar system size calculator", "solar roof area calculator", "solar array sizing calculator"],
  icon: "sun",
  popular: true,
  inputs: [
    kwhInput("monthlyKwh", "Electricity consumption per month (kWh)", "900", "Use a recent bill or an average across seasons."),
    editablePercent("offsetPct", "Desired electricity offset (%)", "80", "Share of consumption you want solar generation to cover on an annual-average basis."),
    moneyInput("peakSunHours", "Peak sun hours per day", "4.8", "A location and orientation planning assumption, not a production promise.", { min: 0, step: 0.1 }),
    editablePercent("systemLossPct", "Estimated system losses (%)", "20", "Combined allowance for inverter, temperature, wiring, soiling, mismatch, shading and availability."),
    moneyInput("panelWatts", "Panel rating (W)", "420", "Use the proposed module rating.", { min: 1, step: 5 }),
    select("areaUnit", "Area unit", [["sqft", "Square feet"], ["sqm", "Square meters"]]),
    moneyInput("panelArea", "Area per panel", "22", "Include a planning allowance for spacing if desired. Use the selected area unit.", { min: 0, step: 0.5 }),
    moneyInput("roofArea", "Available roof area (optional)", "500", "Enter zero to skip the fit check. Before setbacks and obstructions.", { min: 0, step: 1 }),
  ],
  formula: "Required kW = target daily kWh ÷ peak sun hours ÷ (1 − system losses); panels = required watts ÷ panel watts, rounded up",
  explain: "Monthly consumption is converted to an average daily target, then peak sun hours and system losses convert that energy target into DC array power. Panel count is rounded up, so the installed size and generation are recalculated after rounding.",
  example: { title: "900 kWh/month at 80% offset", steps: ["The solar target is 720 kWh/month, or about 23.66 kWh/day.", "At 4.8 peak sun hours and 20% losses: 23.66 ÷ 4.8 ÷ 0.8 = 6.16 kW.", "With 420 W panels, the calculator rounds up to 15 panels or 6.3 kW DC."], result: "The example needs about 330 ft² using the editable 22 ft² per-panel allowance." },
  howTo: ["Enter average monthly electricity consumption from bills.", "Choose the share of consumption you want to offset.", "Use a local peak-sun-hour planning value and a realistic system-loss allowance.", "Enter the exact panel wattage and area, then compare the result with a site-specific model."],
  sections: [
    ["Annual offset is not hourly independence", "A system sized for annual energy offset still exports at midday and imports at night unless storage or load shifting is present. Grid rules determine how exports are credited."],
    ["Roof area is only a first screen", "Setbacks, vents, chimneys, shading, fire-access pathways, tilt, orientation, structural capacity and module dimensions determine the real layout. This calculation cannot certify that an array fits or is safe."],
  ],
  faq: [["Why not size only from panel watts?", "Energy production depends on sunlight and system losses, not just nameplate watts. The same panel produces different energy in different locations and orientations."], ["What losses should I enter?", "PVWatts-style planning often uses a combined double-digit allowance. Increase it for substantial shading, high temperatures, long wiring runs or poor orientation."]],
  related: ["solar-payback", "solar-battery-capacity", "electricity-bill", "time-of-use-cost"],
  references: [link("https://pvwatts.nlr.gov/pvwatts.php", "NLR PVWatts production estimator"), link("https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics", "Energy.gov: solar photovoltaic system design basics")],
  disclaimer: "Preliminary planning estimate only. It is not a certified electrical design, structural assessment, shading study, interconnection design or installation instruction.",
});

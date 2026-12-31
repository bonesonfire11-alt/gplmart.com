import { defineTool, link } from "./define";
import { editablePercent, kwhInput, tariffInput } from "./energy-inputs";
import { currencyInput, moneyInput } from "./shared";

export const heatPumpOperatingCostCalculator = defineTool({
  id: "heat-pump-operating-cost",
  category: "energy",
  title: "Heat Pump Operating Cost Calculator",
  shortTitle: "Heat pump cost",
  description: "Estimate annual heat-pump electricity use and operating cost from useful heat demand, seasonal COP, hot water, backup heat, tariff and maintenance.",
  keywords: ["heat pump operating cost calculator", "heat pump running cost calculator", "heat pump electricity use calculator", "scop cost calculator", "heat pump vs electric heat cost"],
  icon: "zap",
  inputs: [
    currencyInput(),
    kwhInput("heatDemandKwh", "Useful space heat demand per year (kWh)", "12000", "Heat delivered to the building, not electricity input. Use a heat-loss estimate or prior heating energy converted carefully."),
    moneyInput("scop", "Seasonal COP (SCOP)", "3.5", "Seasonal useful heat divided by electricity. Use the rating for the matching climate and flow temperature.", { min: 0.5, step: 0.1 }),
    kwhInput("hotWaterKwh", "Useful hot-water heat per year (kWh)", "2500"),
    moneyInput("hotWaterCop", "Hot-water performance factor", "2.5", undefined, { min: 0.5, step: 0.1 }),
    editablePercent("backupSharePct", "Direct electric backup share (%)", "5", "Share of space heat supplied by resistance backup rather than the heat pump."),
    tariffInput(),
    moneyInput("maintenanceYearly", "Maintenance allowance per year", "150", "Editable illustrative allowance. Use your service contract or expected maintenance cost."),
  ],
  formula: "Electricity = space heat × (1 − backup share) ÷ SCOP + backup heat + hot-water heat ÷ hot-water COP",
  explain: "A heat pump's seasonal coefficient of performance is useful heat divided by electrical input across a season. Direct backup heat is treated as one unit of heat per unit of electricity. The result is operating energy only, not equipment sizing.",
  example: { title: "12,000 kWh of space heat at SCOP 3.5", steps: ["With 5% backup, 11,400 kWh is supplied by the heat pump: 11,400 ÷ 3.5 = 3,257 kWh.", "Backup adds 600 kWh and hot water adds 2,500 ÷ 2.5 = 1,000 kWh.", "Total electricity is about 4,857 kWh; at 0.18/kWh energy cost is about 874.29."], result: "Including a 150 maintenance allowance, the illustrated annual operating cost is about 1,024.29." },
  howTo: ["Enter useful annual heat demand, not the heat pump's electrical rating.", "Use a SCOP that matches the climate and emitter/flow-temperature assumptions.", "Include hot water separately if it is not already in the heat demand.", "Set the backup share to reflect your climate and system design."],
  sections: [
    ["SCOP is seasonal, not a laboratory constant", "Defrost, cycling, flow temperature, emitter sizing, controls and climate affect seasonal performance. A brochure SCOP is useful only when its test assumptions resemble the installation."],
    ["Operating cost is not installation payback", "This page compares energy and maintenance inputs. It does not calculate installation cost, grants, financing, equipment life or payback. Use those figures in a separate ownership analysis."],
  ],
  faq: [["Can I compare with gas or oil?", "Not directly on this page because combustion efficiency, fuel units and emissions differ. You can still compare the heat-pump result with a separately calculated fuel cost."], ["Why include backup heat separately?", "Resistance backup delivers much less heat per kWh than the heat pump, so even a small share of annual heat can materially raise electricity use."]],
  related: ["heater-electricity-cost", "ac-electricity-cost", "electricity-bill", "time-of-use-cost"],
  references: [link("https://www.energy.gov/articles/pump-your-savings-heat-pumps", "Energy.gov: heat pump systems"), link("https://bsesc.energy.gov/teaching-materials/building-science-education-4-2-understanding-copeerseer-heat-pumpair", "DOE Building Science Education: COP, EER and SEER")],
  disclaimer: "An operating-energy estimate, not heat-loss sizing, system design, installation advice or a safety assessment. Actual performance depends on climate, equipment, controls and installation quality.",
});

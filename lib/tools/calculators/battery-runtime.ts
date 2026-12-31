import { defineTool, link, select } from "./define";
import { editablePercent } from "./energy-inputs";
import { moneyInput } from "./shared";

export const batteryRuntimeCalculator = defineTool({
  id: "battery-runtime",
  category: "energy",
  title: "Battery Runtime Calculator",
  shortTitle: "Battery runtime",
  description: "Estimate how long a battery will run a load from Wh, Ah or mAh, voltage, usable capacity, conversion efficiency, continuous load and idle draw.",
  keywords: ["battery runtime calculator", "battery run time calculator", "ah to hours calculator", "how long will a battery last", "battery watt hours runtime"],
  icon: "battery",
  popular: true,
  inputs: [
    moneyInput("capacity", "Battery capacity", "1200", undefined, { step: 1 }),
    select("capacityUnit", "Capacity unit", [["wh", "Watt-hours (Wh)"], ["ah", "Amp-hours (Ah)"], ["mah", "Milliamp-hours (mAh)"]]),
    moneyInput("voltage", "Nominal voltage (V)", "12", "Required for Ah and mAh. Use the battery or cell nominal voltage, not inverter output voltage.", { min: 0, step: 0.1, visibleWhen: { inputId: "capacityUnit", equals: ["ah", "mah"] } }),
    editablePercent("usablePct", "Usable capacity (%)", "80", "Share of nominal capacity you plan to use. Leave a reserve when chemistry, warranty or system settings require one."),
    editablePercent("efficiencyPct", "Conversion efficiency (%)", "90", "Inverter or converter efficiency for the load path being modeled.", { min: 1 }),
    moneyInput("loadWatts", "Average load (W)", "100", "Use measured average power where possible.", { step: 1 }),
    moneyInput("idleWatts", "System idle draw (W)", "0", "Optional inverter or system overhead that continues while the load is powered.", { step: 0.5 }),
  ],
  formula: "Runtime hours = nominal Wh × usable share × efficiency ÷ (load W + idle W)",
  explain: "Amp-hours are first converted to watt-hours using nominal voltage. Usable capacity reserves part of the battery, conversion efficiency accounts for inverter or converter loss, and the remaining energy is divided by total continuous load.",
  example: { title: "100 Ah at 12 V running a 100 W load", steps: ["100 Ah × 12 V = 1,200 Wh nominal.", "At 80% usable capacity and 90% efficiency, output energy is 864 Wh.", "864 ÷ 100 W = 8.64 hours."], result: "The estimate is about 8h 38m before load variation and battery behavior." },
  howTo: ["Enter capacity in the unit printed on the battery and the matching nominal voltage.", "Set usable capacity according to the manufacturer's recommendation or your reserve policy.", "Include conversion efficiency once, not multiple times.", "Add inverter idle draw separately when it applies."],
  sections: [
    ["Why real runtime differs", "Battery voltage, discharge rate, temperature, age, cutoff behavior and changing loads can all move the result. High discharge rates often reduce usable energy, especially for lead-acid batteries."],
    ["Capacity and power are different questions", "This calculator estimates energy duration. It does not check whether the battery, inverter, wiring or protection can safely supply the peak current. Follow manufacturer instructions and qualified professional guidance."],
  ],
  faq: [["Should I use gross or usable battery capacity?", "Enter the rated nominal capacity, then use the usable-capacity percentage to represent the portion you intend to use. Some products already publish usable capacity; avoid double-counting a reserve."], ["Does inverter efficiency apply to DC loads?", "Only if the conversion is actually in the load path. For a direct DC load, set efficiency to 100% or the real DC converter efficiency."]],
  related: ["power-bank-capacity", "solar-battery-capacity", "generator-fuel-cost", "kwh-consumption"],
  references: [link("https://www.nist.gov/pml/special-publication-811", "NIST Guide for the Use of the International System of Units"), link("https://www.energy.gov/sites/default/files/2019/07/f64/bbrn-energy-storage-batteries-032819.pdf", "US DOE: energy storage and batteries")],
  disclaimer: "A constant-power planning estimate, not an electrical design or safety rating. No wiring, installation, charging or battery-modification instructions are provided.",
});

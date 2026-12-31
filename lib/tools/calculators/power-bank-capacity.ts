import { defineTool, link, select } from "./define";
import { editablePercent } from "./energy-inputs";
import { moneyInput } from "./shared";

export const powerBankCapacityCalculator = defineTool({
  id: "power-bank-capacity",
  category: "technology",
  title: "Power Bank Capacity Calculator",
  shortTitle: "Power bank capacity",
  description: "Convert power bank mAh to watt-hours, estimate real device charges after usable capacity and conversion losses, and calculate runtime for a steady load.",
  keywords: ["power bank capacity calculator", "power bank how many charges", "mah to wh calculator", "power bank runtime calculator", "power bank wh airline calculator"],
  icon: "battery",
  popular: true,
  inputs: [
    moneyInput("bankCapacity", "Power bank capacity", "20000", undefined, { step: 100 }),
    select("bankUnit", "Power bank capacity unit", [["mah", "mAh"], ["ah", "Ah"], ["wh", "Wh"]]),
    moneyInput("bankVoltage", "Power bank cell voltage (V)", "3.7", "Power banks usually rate mAh at internal cell voltage, often 3.6–3.7 V, not USB output voltage.", { step: 0.05, visibleWhen: { inputId: "bankUnit", equals: ["ah", "mah"] } }),
    editablePercent("usablePct", "Usable bank capacity (%)", "90", "Share of nominal energy you expect to access before the bank shuts off.", { min: 1 }),
    editablePercent("efficiencyPct", "Overall conversion efficiency (%)", "75", "Covers voltage conversion, cable, heat and the device's charging control. Wireless charging is often lower.", { min: 1 }),
    moneyInput("deviceCapacity", "Device battery capacity", "4000", undefined, { step: 100 }),
    select("deviceUnit", "Device capacity unit", [["mah", "mAh"], ["ah", "Ah"], ["wh", "Wh"]]),
    moneyInput("deviceVoltage", "Device cell voltage (V)", "3.85", "Use the battery voltage when capacity is entered in mAh or Ah.", { step: 0.05, visibleWhen: { inputId: "deviceUnit", equals: ["ah", "mah"] } }),
    moneyInput("desiredCharges", "Desired full charges", "3", "Used to estimate the bank energy required.", { min: 0, step: 0.5 }),
    moneyInput("loadWatts", "Steady load to power (W)", "10", "Enter zero to skip runtime. Use average output power.", { step: 0.5 }),
  ],
  formula: "Wh = mAh × V ÷ 1,000; charges = bank Wh × usable share × efficiency ÷ device Wh",
  explain: "mAh is converted into watt-hours so batteries at different voltages can be compared. Usable capacity represents the part of the bank available before cutoff, while efficiency represents losses between stored energy and energy reaching the device battery.",
  example: { title: "20,000 mAh power bank and a 4,000 mAh phone", steps: ["20,000 mAh × 3.7 V ÷ 1,000 = 74 Wh in the bank.", "4,000 mAh × 3.85 V ÷ 1,000 = 15.4 Wh in the phone.", "At 90% usable capacity and 75% efficiency, delivered energy is 49.95 Wh, or about 3.24 full charges."], result: "The same bank would run a steady 10 W load for about 5 hours in this example." },
  howTo: ["Enter the power bank capacity exactly as rated, with its internal cell voltage.", "Enter the device battery capacity and voltage from its specification.", "Adjust usable capacity and efficiency rather than treating printed mAh as delivered energy.", "Add a steady load in watts if you want runtime as well as charge count."],
  sections: [
    ["Why mAh comparisons mislead", "Milliamp-hours omit voltage. A 20,000 mAh bank at 3.7 V stores 74 Wh; the same mAh at a different voltage is a different amount of energy. Watt-hours are the correct common unit."],
    ["Airline categories are not airline approval", "Many passenger rules use watt-hour thresholds, but airlines and regulators can differ in details and implementation. Check the current rule for your carrier and route before travel."],
  ],
  faq: [["Why do I get fewer charges than the mAh ratio suggests?", "Energy is lost in the bank's voltage conversion, the cable and the device's charging control. The bank may also reserve energy before shutdown."], ["Can this fast-charge my laptop?", "This page estimates energy, not charging protocol or power. Check whether one output port supports the watts and protocol the laptop requires."]],
  related: ["battery-runtime", "solar-battery-capacity", "kwh-consumption", "ev-charging-time"],
  references: [link("https://www.faa.gov/hazmat/packsafe/lithium-batteries", "US FAA PackSafe lithium battery guidance"), link("https://www.iata.org/en/programs/cargo/dgr/", "IATA dangerous goods regulations information")],
  disclaimer: "An energy estimate, not a charging-compatibility, airline-compliance or battery-safety determination. Do not modify batteries or charging equipment.",
});

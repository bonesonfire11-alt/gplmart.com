import { defineTool, link } from "./define";
import { editablePercent, kwhInput } from "./energy-inputs";
import { moneyInput } from "./shared";

export const solarBatteryCapacityCalculator = defineTool({
  id: "solar-battery-capacity",
  category: "energy",
  title: "Solar Battery Capacity Estimator",
  shortTitle: "Solar battery size",
  description: "Estimate nominal solar battery capacity and amp-hours from critical daily load, backup days, usable depth of discharge, inverter efficiency and system voltage.",
  keywords: ["solar battery capacity calculator", "solar battery bank size calculator", "backup battery capacity estimator", "battery autonomy calculator", "off grid battery bank calculator"],
  icon: "battery",
  inputs: [
    kwhInput("dailyBackupKwh", "Critical load per backup day (kWh)", "8", "Include only essential circuits expected to run during the backup window."),
    moneyInput("autonomyDays", "Backup autonomy (days)", "1.5", "Days the battery must carry the load without solar charging.", { min: 0.5, step: 0.5 }),
    editablePercent("depthOfDischargePct", "Usable depth of discharge (%)", "80", "Use the manufacturer's usable-capacity recommendation. Some products already reserve part of nominal capacity.", { min: 1 }),
    editablePercent("inverterEfficiencyPct", "Inverter efficiency (%)", "95", "Conversion efficiency for battery-to-AC delivery.", { min: 1 }),
    moneyInput("systemVoltage", "Battery bank voltage (V)", "48", "Used only to convert kWh to amp-hours.", { min: 1, step: 1 }),
    moneyInput("batteryUnitKwh", "Nominal capacity of one battery (kWh)", "5", "Used to round the estimate to whole battery units.", { min: 0.1, step: 0.1 }),
  ],
  formula: "Nominal kWh = daily load × autonomy days ÷ usable depth of discharge ÷ inverter efficiency",
  explain: "The battery must deliver the critical load across the full autonomy window. Usable depth of discharge and inverter efficiency reduce the energy available from each nominal kWh, so the required nameplate capacity is larger than the backup energy itself.",
  example: { title: "8 kWh per day for 1.5 days", steps: ["The backup window needs 12 kWh delivered.", "At 80% usable depth and 95% inverter efficiency: 12 ÷ 0.8 ÷ 0.95 = 15.79 kWh nominal.", "At 48 V that is about 329 Ah."], result: "Using 5 kWh battery units, the planning estimate rounds up to four units or 20 kWh nominal." },
  howTo: ["Estimate critical-load energy per day, not the whole home if only essential circuits are backed up.", "Choose the number of days the bank must last without charging.", "Use manufacturer guidance for usable depth of discharge.", "Enter inverter efficiency and battery voltage, then round to available battery units."],
  sections: [
    ["Energy capacity is not power capacity", "A bank may store enough energy but still fail to start a pump or run simultaneous large loads. Inverter continuous and surge ratings are separate checks not performed here."],
    ["Autonomy is a design choice", "Grid-backup users often need less autonomy than off-grid homes. Solar generation during the outage, generator support, critical-load selection and weather risk all change the right value."],
  ],
  faq: [["Should I enter gross or usable battery size?", "Enter nominal capacity in the calculation and use the usable depth input. If a product already advertises usable kWh, avoid applying another hidden reserve."], ["Does this calculate charging time?", "No. Charging depends on available solar power, charger limits and battery behavior. This page sizes energy storage for the autonomy window."]],
  related: ["solar-panel-sizing", "solar-payback", "battery-runtime", "generator-fuel-cost"],
  references: [link("https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics", "Energy.gov: solar photovoltaic system design basics"), link("https://www.energy.gov/sites/default/files/2019/07/f64/bbrn-energy-storage-batteries-032819.pdf", "US DOE: energy storage and batteries")],
  disclaimer: "Preliminary energy-sizing estimate only. It does not size inverter power, surge current, wiring, protection, charging equipment or installation. Use qualified professionals.",
});

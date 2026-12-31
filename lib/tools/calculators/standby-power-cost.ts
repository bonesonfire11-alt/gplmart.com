import { defineTool, link, rows, textField } from "./define";
import { editablePercent, tariffInput } from "./energy-inputs";
import { countInput, currencyInput, moneyInput } from "./shared";

export const standbyPowerCostCalculator = defineTool({
  id: "standby-power-cost",
  category: "energy",
  title: "Standby Power Cost Calculator",
  shortTitle: "Standby power",
  description: "Add up phantom or vampire loads from devices in standby and estimate daily, monthly and annual energy cost plus a reduction scenario.",
  keywords: ["standby power cost calculator", "phantom load calculator", "vampire power calculator", "standby electricity cost", "always on device energy cost"],
  icon: "zap",
  inputs: [
    currencyInput(),
    rows("devices", "Devices", "Device", [
      textField("name", "Device"),
      moneyInput("standbyWatts", "Standby draw (W)", "5", "Measure with a plug-in meter where possible; published typical values vary widely.", { step: 0.1 }),
      countInput("quantity", "Quantity", "1", undefined, { min: 1 }),
      moneyInput("hoursPerDay", "Hours in standby per day", "24", undefined, { max: 24, step: 0.5 }),
    ], [
      { name: "Router and mesh network", standbyWatts: "12", quantity: "1", hoursPerDay: "24" },
      { name: "Television and console", standbyWatts: "8", quantity: "1", hoursPerDay: "20" },
      { name: "Chargers and small electronics", standbyWatts: "4", quantity: "1", hoursPerDay: "24" },
    ], { maxRows: 15 }),
    tariffInput(),
    editablePercent("reductionPct", "Reduction scenario (%)", "50", "Share of standby energy you might eliminate. This is a scenario, not a promised saving."),
  ],
  formula: "Annual kWh = standby W ÷ 1,000 × standby hours/day × 365; cost = kWh × tariff",
  explain: "Standby loads are small but persistent. Each row multiplies watts, quantity and hours in standby, then the devices are added. The continuous average draw converts annual energy back into an always-on-equivalent watt figure.",
  example: { title: "Three small standby groups", steps: ["The example rows total about 16.55 kWh/month-equivalent or 198.56 kWh/year.", "At the editable 0.18/kWh rate, annual cost is about 35.74.", "A 50% reduction scenario is worth about 17.87 per year."], result: "The continuous average draw is about 22.7 W." },
  howTo: ["Add devices that remain plugged in when not actively used.", "Use measured standby watts rather than maximum operating watts.", "Enter the hours each device spends in standby, not the hours you actively use it.", "Compare the total with a reduction scenario before buying control devices."],
  sections: [
    ["Standby is not automatically waste", "Networking, recording, remote wake, clocks and safety functions may be useful. The calculation shows consumption; it does not decide whether that consumption has value."],
    ["Measure before acting", "A low-cost plug-in meter can reveal which devices matter. Chargers often draw far less than people expect, while set-top boxes, old consoles and networking equipment can be more significant."],
  ],
  faq: [["Is unplugging everything worth it?", "Not always. The cost depends on watts and hours. Convenience, device wear, settings loss and the power used by smart plugs also matter."], ["Why is annual cost higher than expected?", "A 10 W continuous load uses 87.6 kWh over a year. Small continuous loads accumulate because they run for thousands of hours."]],
  related: ["electricity-bill", "kwh-consumption", "appliance-cost-comparison", "time-of-use-cost"],
  references: [link("https://www.energy.gov/cmei/femp/low-standby-power-products", "Energy.gov: low standby power products"), link("https://standby.lbl.gov/", "Lawrence Berkeley National Laboratory standby power data")],
  disclaimer: "An estimate of entered standby consumption. Potential savings are scenarios, not guarantees, and useful standby functions are not treated as waste.",
});

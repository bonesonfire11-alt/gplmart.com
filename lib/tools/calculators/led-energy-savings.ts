import { defineTool, link } from "./define";
import { hoursPerDayInput, tariffInput } from "./energy-inputs";
import { countInput, currencyInput, moneyInput } from "./shared";

export const ledEnergySavingsCalculator = defineTool({
  id: "led-energy-savings",
  category: "energy",
  title: "LED Energy Savings Calculator",
  shortTitle: "LED savings",
  description: "Compare existing bulbs with LEDs by energy use, electricity cost, replacement bulbs, payback period and multi-year savings.",
  keywords: ["led energy savings calculator", "led vs incandescent savings calculator", "led bulb payback calculator", "lighting energy cost calculator", "how much money do led bulbs save"],
  icon: "lightbulb",
  inputs: [
    currencyInput(),
    countInput("bulbs", "Number of bulbs", "10", undefined, { min: 1, max: 500 }),
    moneyInput("oldWatts", "Existing bulb watts", "60", undefined, { step: 1 }),
    moneyInput("ledWatts", "LED bulb watts", "9", "Match lumens and color quality rather than watts alone.", { step: 0.5 }),
    hoursPerDayInput("hoursPerDay", "4"),
    tariffInput(),
    moneyInput("ledPrice", "Price per LED bulb", "4", "Editable illustrative price. Use the multipack price you would actually pay."),
    moneyInput("oldPrice", "Price per existing replacement bulb", "1", "Used to count replacement cost over the analysis period."),
    moneyInput("ledLifeHours", "LED rated life (hours)", "15000", undefined, { min: 1, step: 500 }),
    moneyInput("oldLifeHours", "Existing bulb rated life (hours)", "1000", undefined, { min: 1, step: 100 }),
    countInput("years", "Analysis period (years)", "10", undefined, { min: 1, max: 30 }),
  ],
  formula: "Annual saving = bulbs × (old W − LED W) ÷ 1,000 × hours/day × 365 × tariff",
  explain: "Energy savings are combined with bulb replacement cost. Rated life determines how many bulbs each socket is expected to consume during the analysis period. Payback compares only the higher initial LED price with annual electricity savings.",
  example: { title: "Ten 60 W bulbs replaced by 9 W LEDs", steps: ["The power reduction is 51 W per bulb, or 510 W for ten.", "At 4 hours/day that saves about 744.6 kWh/year.", "At 0.18/kWh, annual energy savings are about 134.03."], result: "The 30 higher initial LED cost in this illustration pays back in about 2.7 months before replacement-cost effects." },
  howTo: ["Count the bulbs you will actually replace.", "Enter the existing and replacement wattage from the packaging.", "Use rated life from the bulb box because it affects replacement cost.", "Use your own electricity price and analysis period."],
  sections: [
    ["Match light, not watts", "Lumens measure light output. A 60 W incandescent replacement is often around 800 lumens, but the wattage needed varies by LED product. Check brightness, color temperature, dimming and fixture compatibility."],
    ["Rated life is not a promise", "Heat, enclosed fixtures, dimmers, switching cycles and product quality can shorten real life. The replacement count is a simple planning estimate based on the entered rated hours."],
  ],
  faq: [["Does this include air-conditioning savings?", "No. Less heat from lighting can reduce cooling load in some spaces and seasons, but that effect depends on the building and climate."], ["Why count replacement bulbs?", "Long-life LEDs often avoid several incandescent replacements. That can be a meaningful part of total cost even when electricity savings are small."]],
  related: ["appliance-cost-comparison", "kwh-consumption", "electricity-bill", "standby-power-cost"],
  references: [link("https://www.energy.gov/sites/prod/files/consumer_light_bulb_changes.pdf", "US DOE: consumer light bulb changes"), link("https://www.energystar.gov/products/learn-about-brightness", "ENERGY STAR: lumens and brightness")],
  disclaimer: "An estimate from editable assumptions. It is not a lighting design, electrical-safety assessment or guarantee of bulb lifetime.",
});

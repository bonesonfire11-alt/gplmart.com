import { link } from "./define";
import { areaRows, count, measure, price, waste } from "./measure";
import { moneyInput, percentInput } from "./shared";
import { defineProject } from "./project";

export const insulationCalculator = defineProject({
  id: "insulation",
  category: "construction",
  title: "Insulation Material Calculator",
  shortTitle: "Insulation",
  description: "Find packages or bags of insulation for attics, walls and floors from label coverage, framing share and layers, with a depth check for R-value.",
  keywords: ["insulation calculator", "how much insulation do i need", "attic insulation calculator", "insulation batts calculator"],
  icon: "hard-hat",
  diagram: "room",
  inputs: [
    areaRows("Area", ["rectangle", "triangle", "area"], [{ length: "40", width: "25" }]),
    percentInput("framingPct", "Area taken by framing (%)", "10"),
    measure("coverage", "Coverage per package", "area", "88", { help: "For loose fill, use bag coverage at your target R-value." }),
    count("layers", "Layers", "1", { min: 1, max: 4 }),
    waste("5"),
    moneyInput("targetR", "Target R-value (US)", "38", undefined, { max: 100, step: 1 }),
    moneyInput("rPerInch", "Material R-value per inch", "3.2", undefined, { max: 10 }),
    price("packagePrice", "Price per package", "55"),
  ],
  formula: "Packages = area × (1 − framing) × layers × (1 + waste) ÷ coverage per package",
  explain: "Package coverage from the label drives the count. Dividing target R by R per inch gives an indicative thickness only.",
  example: { title: "A 1,000 ft² attic floor", steps: ["Excluding 10% framing leaves 900 ft².", "With 5% waste that is 945 ft².", "945 ÷ 88 = 10.7."], result: "Buy 11 packages." },
  howTo: ["Measure the area to be covered.", "Choose a product and copy its coverage per package.", "Compare the depth estimate with the space available."],
  sections: [
    ["R-value targets depend on climate", "Recommended levels differ by climate zone and by attic, wall or floor. Check local requirements and energy guidance rather than relying on the default."],
    ["Air sealing and ventilation", "Insulation performs poorly around air leaks, compression and gaps. Keep required ventilation and clearances around heat sources. Ask a professional about damp areas or older electrical wiring."],
  ],
  faq: [["Can I stack R-values?", "Uncompressed layers add approximately, but compression reduces performance."], ["What is RSI?", "It is the metric thermal resistance. R-value times 0.1761 gives RSI."]],
  related: ["drywall", "square-footage", "roofing", "paint"],
  references: [link("https://www.energy.gov/sites/default/files/2021-11/ES-HomeInsulation_081721E-a.pdf", "US Department of Energy: Consumer Guide to Home Insulation (PDF)")],
});

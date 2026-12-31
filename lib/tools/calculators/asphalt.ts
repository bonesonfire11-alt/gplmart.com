import { link } from "./define";
import { areaRows, measure, price, waste } from "./measure";
import { defineProject } from "./project";

export const asphaltCalculator = defineProject({
  id: "asphalt",
  category: "construction",
  title: "Asphalt Calculator",
  shortTitle: "Asphalt",
  description: "Convert paved area and compacted thickness into tons and tonnes of asphalt mix, with editable density, waste and delivered cost.",
  keywords: ["asphalt calculator", "asphalt tonnage calculator", "tons of hot mix asphalt", "driveway asphalt calculator"],
  icon: "hard-hat",
  diagram: "slab",
  inputs: [
    areaRows("Area", ["rectangle", "circle", "triangle", "area"], [{ length: "40", width: "12" }]),
    measure("thickness", "Compacted thickness", "small", "3"),
    measure("density", "Compacted density", "density", "145", { help: "Use the value for your mix design if you have it." }),
    waste("5"),
    measure("tonPrice", "Mix price", "pricePerMass", "120"),
    price("delivery", "Delivery fee", "0"),
  ],
  formula: "Tons = area × compacted thickness × density ÷ 2,000 × (1 + waste)",
  explain: "Compacted volume times compacted density gives the weight of mix in the finished surface. Waste is added for the order.",
  example: { title: "A 40 × 12 ft driveway, 3 in thick", steps: ["480 ft² × 0.25 ft = 120 ft³.", "120 × 145 lb = 17,400 lb, or 8.7 US tons."], result: "With 5% waste, order about 9.14 tons." },
  howTo: ["Enter each paved area.", "Use finished compacted thickness, calculating each layer separately.", "Replace density and price with the plant's figures."],
  sections: [
    ["Loose depth is greater", "Mix is placed thicker than its finished depth and compacted by rolling. Entering loose depth with compacted density would overstate the tonnage."],
    ["Small jobs", "Asphalt must be placed hot and plants often set minimum loads. Ask for the minimum order and delivery terms before assuming the calculated tonnage can be bought."],
  ],
  faq: [["Does this include the gravel base?", "No. Use the gravel calculator for the base layer."], ["Can it estimate cold patch bags?", "Use the weight in kilograms or pounds and divide by the bag weight."]],
  related: ["gravel", "concrete", "paver", "square-footage"],
  references: [link("https://handbook.asphaltpavement.org/section/7-5-layer-thickness/", "National Asphalt Pavement Association handbook: layer thickness")],
});

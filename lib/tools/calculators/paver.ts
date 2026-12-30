import { link } from "./define";
import { areaRows, measure, price, waste } from "./measure";
import { percentInput } from "./shared";
import { defineProject } from "./project";

export const paverCalculator = defineProject({
  id: "paver",
  category: "home-improvement",
  title: "Paver Calculator",
  shortTitle: "Pavers",
  description: "Estimate patio or walkway pavers together with compacted base gravel and bedding sand, using your paver size, joint and layer depths.",
  keywords: ["paver calculator", "patio paver calculator", "paver base and sand calculator", "how many pavers do i need"],
  icon: "ruler",
  diagram: "slab",
  inputs: [
    areaRows("Area", ["rectangle", "circle", "triangle", "area"], [{ length: "12", width: "10" }]),
    measure("paverLength", "Paver length", "small", "8"),
    measure("paverWidth", "Paver width", "small", "4"),
    measure("joint", "Joint width", "small", "0.125"),
    waste("5", "Cuts and breakage (%)"),
    measure("baseDepth", "Compacted base depth", "small", "4"),
    percentInput("compactionPct", "Extra base for compaction (%)", "15"),
    measure("sandDepth", "Bedding sand depth", "small", "1"),
    price("paverPrice", "Price per paver", "0.6"),
    measure("basePrice", "Base gravel price", "pricePerVolume", "55"),
    measure("sandPrice", "Sand price", "pricePerVolume", "50"),
  ],
  formula: "Pavers = area × (1 + waste) ÷ module area; base = area × depth × (1 + compaction)",
  explain: "The module is one paver plus its joint. Base and sand are separate layers under the same plan area.",
  example: { title: "A 12 × 10 ft patio with 8 × 4 in pavers", steps: ["120 ft² plus 5% ÷ 0.233 ft² gives 542 pavers.", "A 4 in base plus 15% is 46 ft³, or 1.70 yd³."], result: "Buy 542 pavers, 1.70 yd³ of base and 0.39 yd³ of sand." },
  howTo: ["Measure the finished paved area.", "Enter actual paver dimensions.", "Set base depth from the guidance for your use and soil."],
  sections: [
    ["Base depth is site-specific", "Driveways, clay soils and freeze-thaw climates generally call for more base than a garden path on firm ground. Follow paver maker and industry guidance."],
    ["Edges and jointing sand", "Edge restraint, jointing or polymeric sand and geotextile are not counted. Excavation must also remove enough soil for all layers."],
  ],
  faq: [["Why add more to the base than to the pavers?", "Loose aggregate loses volume when compacted."], ["Can I mix paver sizes?", "Run the area portion covered by each size separately."]],
  related: ["gravel", "tile", "brick", "square-footage"],
  references: [link("https://www.masonryandhardscapes.org/", "Concrete Masonry and Hardscapes Association")],
});

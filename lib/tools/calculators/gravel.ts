import { link } from "./define";
import { bulkInputs } from "./bulk-inputs";
import { defineProject } from "./project";

export const gravelCalculator = defineProject({
  id: "gravel",
  category: "construction",
  title: "Gravel Calculator",
  shortTitle: "Gravel",
  description: "Calculate gravel or crushed stone by volume and weight for driveways, paths and bases, with compaction, bag count and bulk delivery cost.",
  keywords: ["gravel calculator", "tons of gravel calculator", "crushed stone calculator", "driveway gravel cubic yards"],
  icon: "hard-hat",
  diagram: "bed",
  inputs: bulkInputs({ size: ["20", "10"], depth: "4", density: "104", allowance: "10", allowanceLabel: "Compaction and waste (%)", bag: "0.5", bagPrice: "5", bulkPrice: "55" }),
  formula: "Weight = area × depth × (1 + allowance) × density",
  explain: "Volume is computed from the area and finished depth, increased for compaction and loss, then converted to weight with the density you enter.",
  example: { title: "A 20 × 10 ft area, 4 in deep", steps: ["200 ft² × 0.333 ft = 66.7 ft³.", "Adding 10% gives 73.3 ft³, or 2.72 yd³.", "At 104 lb/ft³ that is about 7,627 lb."], result: "Order about 2.72 yd³, or 3.81 US tons." },
  howTo: ["Measure each section and the finished depth.", "Ask whether your supplier sells by volume or weight.", "Adjust density and compaction for the stone size."],
  sections: [
    ["Tons are not tonnes", "A US short ton is 2,000 lb, about 907 kg. A metric tonne is 1,000 kg, about 2,205 lb. Both are shown so a quote can be compared without mix-ups."],
    ["Compaction differs by material", "Dense-graded stone with fines packs down much more than clean, rounded pea gravel. A driveway base may also be placed and compacted in several layers."],
  ],
  faq: [["How deep should a gravel driveway be?", "It depends on soil, drainage, climate and vehicle weight. This calculator does not recommend a structural depth."], ["Are bags economical?", "Usually only for small areas. Compare the two costs shown."]],
  related: ["paver", "concrete", "asphalt", "topsoil"],
  references: [link("https://www.nist.gov/pml/special-publication-811", "NIST SP 811 unit conversion guide")],
});

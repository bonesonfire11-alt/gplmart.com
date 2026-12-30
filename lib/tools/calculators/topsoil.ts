import { link } from "./define";
import { bulkInputs } from "./bulk-inputs";
import { defineProject } from "./project";

export const topsoilCalculator = defineProject({
  id: "topsoil",
  category: "gardening",
  title: "Topsoil Calculator",
  shortTitle: "Topsoil",
  description: "Estimate topsoil for leveling, new lawns and beds by volume and weight, including a settling allowance and bag or truckload cost.",
  keywords: ["topsoil calculator", "how much topsoil do i need", "cubic yards of soil for lawn", "topsoil weight calculator"],
  icon: "ruler",
  diagram: "bed",
  inputs: bulkInputs({ size: ["20", "20"], depth: "4", density: "81", allowance: "15", allowanceLabel: "Settling allowance (%)", bag: "0.75", bagPrice: "3.5", bulkPrice: "45" }),
  formula: "Order volume = area × finished depth × (1 + settling allowance)",
  explain: "Loose soil settles after watering and rolling, so the order is larger than the finished volume. Weight uses your chosen bulk density.",
  example: { title: "A 20 × 20 ft lawn area, 4 in deep", steps: ["400 ft² × 0.333 ft = 133.3 ft³.", "Adding 15% gives 153.3 ft³."], result: "Order about 5.68 yd³." },
  howTo: ["Enter the areas and the depth you want after settling.", "Use an average depth where the ground is uneven.", "Ask for screened topsoil if the surface will be seeded."],
  sections: [
    ["Topsoil is not a standard product", "Texture, organic matter, stones and weed seed vary widely between suppliers. Ask what the material is and consider a soil test before blending it into existing ground."],
    ["Plan the delivery", "Several cubic yards weigh multiple tons. Decide where the pile will sit and whether a driveway can take the truck before ordering."],
  ],
  faq: [["How is this different from raised bed soil?", "Raised beds usually use a blend with compost and aeration material. The raised bed calculator splits that mix."], ["Why is wet soil heavier?", "Water fills the pore space, so the same volume can weigh much more after rain."]],
  related: ["raised-bed-soil", "compost", "lawn-seed", "sod"],
  references: [link("https://www.nrcs.usda.gov/conservation-basics/natural-resource-concerns/soil", "USDA NRCS: soil")],
});

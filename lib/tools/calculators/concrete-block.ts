import { link } from "./define";
import { masonryInputs } from "./masonry-inputs";
import { price } from "./measure";
import { defineProject } from "./project";

export const concreteBlockCalculator = defineProject({
  id: "concrete-block",
  category: "construction",
  title: "Concrete Block Calculator",
  shortTitle: "Concrete block",
  description: "Estimate concrete masonry units for walls with openings, using editable block and joint dimensions, waste allowance and price per block.",
  keywords: ["concrete block calculator", "cinder block calculator", "cmu calculator", "how many blocks for a wall"],
  icon: "hard-hat",
  diagram: "wall",
  inputs: [...masonryInputs({ length: "15.625", height: "7.625", width: "7.625", joint: "0.375" }, "5"), price("unitPrice", "Price per block", "2.5")],
  formula: "Blocks = net wall area ÷ ((length + joint) × (height + joint)) × (1 + waste)",
  explain: "A nominal 8 × 8 × 16 in block measures slightly less so that block plus joint forms a 16 × 8 in module.",
  example: { title: "A 20 × 8 ft wall with a 3 × 7 ft door", steps: ["Net area is 139 ft².", "Each block and joint covers 0.889 ft², giving 156.4 blocks.", "Add 5% waste."], result: "Buy 165 blocks." },
  howTo: ["Enter wall runs and openings.", "Change unit dimensions for half-height, wide or metric blocks.", "Plan whole and half blocks around openings."],
  sections: [
    ["Modular layout saves cuts", "Choosing lengths and heights that are multiples of the block module reduces cutting and waste."],
    ["Cores, grout and reinforcement", "This counts units only. Grouted cells, rebar, lintels, bond beams and caps are separate quantities that depend on the wall design."],
  ],
  faq: [["Is a cinder block the same thing?", "People use the name for concrete masonry units. Current products may not contain cinders, but the count is the same."], ["How many 8×8×16 blocks per square foot?", "About 1.125 with a 3/8 in joint."]],
  related: ["mortar", "brick", "concrete", "square-footage"],
  references: [link("https://www.masonryandhardscapes.org/", "Concrete Masonry and Hardscapes Association")],
});

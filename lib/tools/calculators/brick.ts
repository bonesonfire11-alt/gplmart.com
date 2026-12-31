import { link } from "./define";
import { masonryInputs } from "./masonry-inputs";
import { price } from "./measure";
import { defineProject } from "./project";

export const brickCalculator = defineProject({
  id: "brick",
  category: "construction",
  title: "Brick Calculator",
  shortTitle: "Brick",
  description: "Count bricks for several walls from your brick size, mortar joint, wall layers and door or window openings, with waste and cost.",
  keywords: ["brick calculator", "how many bricks do i need", "bricks per square foot", "brick wall calculator with openings"],
  icon: "hard-hat",
  diagram: "wall",
  inputs: [...masonryInputs({ length: "7.625", height: "2.25", width: "3.625", joint: "0.375" }, "5"), price("unitPrice", "Price per brick", "0.8")],
  formula: "Bricks = net wall area ÷ ((length + joint) × (height + joint)) × layers × (1 + waste)",
  explain: "One brick and its mortar joint occupy a small rectangle on the wall face. Dividing the net area by that rectangle gives bricks per layer.",
  example: { title: "A 20 × 8 ft wall with a 3 × 7 ft door", steps: ["Net area is 160 − 21 = 139 ft².", "A modular brick with a 3/8 in joint covers 21 in², or 6.86 bricks per ft².", "139 × 6.86 ≈ 953.1; add 5%."], result: "Buy 1,001 bricks." },
  howTo: ["Enter the actual brick size sold in your market.", "List doors and windows as openings.", "Set two layers for a double-brick wall."],
  sections: [
    ["Sizes vary by country", "The default is the US modular brick. UK and many other markets use different work sizes and a 10 mm joint. Switch to metric and type the dimensions from the supplier."],
    ["Bonds and special pieces", "Patterns with headers, corners, piers and soldier courses change the count. Add waste or estimate those features separately."],
  ],
  faq: [["Is mortar included?", "No. Use the mortar calculator with the same dimensions."], ["Can this design a garden or retaining wall?", "No. Stability, foundations and reinforcement need appropriate design."]],
  related: ["mortar", "concrete-block", "concrete", "paver"],
  references: [link("https://www.gobrick.com/", "Brick Industry Association")],
});

import { link, select } from "./define";
import { masonryInputs } from "./masonry-inputs";
import { measure, price } from "./measure";
import { moneyInput } from "./shared";
import { defineProject } from "./project";

export const mortarCalculator = defineProject({
  id: "mortar",
  category: "construction",
  title: "Mortar Calculator",
  shortTitle: "Mortar",
  description: "Calculate mortar volume for brick or block joints, with full or face-shell bedding, premixed bag count or cement and sand volumes.",
  keywords: ["mortar calculator", "how much mortar do i need", "mortar for brickwork", "mortar bags for blocks", "cement sand mix for mortar"],
  icon: "hard-hat",
  diagram: "wall",
  inputs: [
    ...masonryInputs({ length: "7.625", height: "2.25", width: "3.625", joint: "0.375" }, "20"),
    select("bedding", "Bedding", [["full", "Full bed (solid brick)"], ["shell", "Face shell (hollow block)"]]),
    measure("shellWidth", "Face shell width", "small", "1.25", { visibleWhen: { inputId: "bedding", equals: "shell" } }),
    measure("bagYield", "Yield of one bag", "capacity", "0.66", { help: "Printed on the premix bag." }),
    price("bagPrice", "Price per bag", "9"),
    moneyInput("sandParts", "Site mix: parts sand to 1 part cement", "4", undefined, { max: 10, step: 0.5 }),
    moneyInput("dryFactor", "Dry volume per unit of wet mortar", "1.33", undefined, { min: 1, max: 2 }),
  ],
  formula: "Mortar = units × ((L + j)(H + j) − L × H) × bedding width × (1 + waste)",
  explain: "The difference between the unit-plus-joint rectangle and the unit face is the joint area. Multiplying by the bedded width gives volume per unit.",
  example: { title: "Modular brick wall, 139 ft² net", steps: ["About 953 bricks are laid.", "Each has 3.84 in² of joint over 3.625 in of depth.", "That is 7.68 ft³, or 9.22 ft³ with 20% waste."], result: "Buy 14 bags yielding 0.66 ft³ each." },
  howTo: ["Match unit and joint sizes to your brick or block estimate.", "Choose face-shell bedding for hollow units where only the edges are bedded.", "Enter the premix yield, or use the cement and sand volumes."],
  sections: [
    ["Waste is high with mortar", "Droppings, board stiffening and joint filling use much more than the theoretical joint volume, so allowances around 20% or higher are common planning figures."],
    ["Mortar types", "Cement, lime and sand proportions affect strength and compatibility with the masonry. Repair of old walls in particular may need a softer mortar. Follow the specification."],
  ],
  faq: [["Does a two-layer wall include the collar joint?", "No. Add the filled space between layers separately."], ["Is this the same as concrete?", "No. Mortar bonds units; concrete contains coarse aggregate and is calculated separately."]],
  related: ["brick", "concrete-block", "concrete", "paver"],
  references: [link("https://www.gobrick.com/", "Brick Industry Association technical resources")],
});

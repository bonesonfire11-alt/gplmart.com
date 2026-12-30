import { defineTool, link, select } from "./define";
import { moneyInput } from "./shared";

export const ratioCalculator = defineTool({
  id: "ratio",
  category: "mathematics",
  title: "Ratio Calculator",
  shortTitle: "Ratio",
  description: "Simplify a ratio including decimals, solve a missing term in a proportion or split a total into two parts in a given ratio.",
  keywords: ["ratio calculator", "simplify ratio", "proportion solver", "split amount by ratio", "aspect ratio calculator"],
  icon: "scale",
  inputs: [
    select("mode", "Calculation", [["solve", "Solve a proportion A : B = C : D"], ["simplify", "Simplify A : B"], ["split", "Split a total"]]),
    moneyInput("a", "A", "1920", undefined, { step: 1 }),
    moneyInput("b", "B", "1080", undefined, { step: 1 }),
    moneyInput("c", "C", "1280", undefined, { step: 1, visibleWhen: { inputId: "mode", equals: "solve" } }),
    moneyInput("total", "Total to split", "500", undefined, { step: 1, visibleWhen: { inputId: "mode", equals: "split" } }),
  ],
  formula: "A : B = C : D  →  D = C × B ÷ A",
  explain: "A proportion states two equal ratios, so the missing term follows from cross multiplication. Simplifying divides both terms by their greatest common divisor.",
  example: { title: "Resize a 1920 by 1080 image to 1280 wide", steps: ["1920 : 1080 simplifies to 16 : 9.", "D = 1280 × 1080 ÷ 1920."], result: "The matching height is 720." },
  howTo: ["Keep A and B in the same units.", "Choose whether to solve, simplify or split.", "For a split, A and B are the number of parts each side receives."],
  sections: [
    ["Ratio is not the same as fraction of the whole", "A 2:3 ratio means the first part is 2 of 5 parts, or 40% of the total, not two thirds. The share rows make that distinction explicit."],
    ["Common uses", "Scaling recipes, keeping an image's aspect ratio, mixing by parts and dividing costs by agreed shares all reduce to the same proportion."],
  ],
  faq: [["Can I enter decimals?", "Yes. Up to six decimal places are scaled to whole numbers before reducing."], ["Are negative terms supported?", "No. Terms must be above zero, which covers physical quantities and parts."]],
  related: ["percentage", "unit-price", "grade"],
  articles: [link("/blog/best-photo-editing-apps-mobile-ranked", "Best mobile photo editing apps")],
  references: [link("https://mathworld.wolfram.com/Ratio.html", "Wolfram MathWorld: ratio")],
});

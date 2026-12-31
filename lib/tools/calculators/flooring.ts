import { link } from "./define";
import { areaRows, count, measure, price, waste } from "./measure";
import { defineProject } from "./project";

export const flooringCalculator = defineProject({
  id: "flooring",
  category: "home-improvement",
  title: "Flooring Calculator",
  shortTitle: "Flooring",
  description: "Estimate laminate, vinyl plank or wood flooring boxes from room sizes and plank pack dimensions, plus underlayment and installation cost.",
  keywords: ["flooring calculator", "laminate flooring calculator", "vinyl plank calculator", "how many boxes of flooring"],
  icon: "ruler",
  diagram: "room",
  inputs: [
    areaRows("Room", ["rectangle", "triangle", "circle", "area"], [{ length: "12", width: "15" }]),
    measure("plankLength", "Plank length", "small", "48"),
    measure("plankWidth", "Plank width", "small", "7"),
    count("perBox", "Planks per box", "10", { min: 1 }),
    waste("10", "Cutting waste (%)"),
    price("boxPrice", "Price per box", "55"),
    measure("underlayRoll", "Underlayment roll coverage", "area", "100", { help: "Use 0 if none is needed." }),
    price("underlayPrice", "Price per underlayment roll", "30"),
    measure("installPrice", "Installation price", "pricePerArea", "0"),
  ],
  formula: "Boxes = room area × (1 + waste) ÷ (plank length × plank width × planks per box)",
  explain: "Box coverage comes from the plank dimensions and count, so it matches the pack in front of you. Boxes are rounded up once for all rooms that share the same floor.",
  example: { title: "A 12 × 15 ft room", steps: ["The floor is 180 ft², or 198 ft² with 10% waste.", "Ten 48 × 7 in planks cover 23.33 ft².", "198 ÷ 23.33 = 8.49."], result: "Buy 9 boxes; underlayment needs 2 rolls of 100 ft²." },
  howTo: ["Add every room that uses the same product.", "Read plank size and count from the box.", "Set the underlayment roll to 0 if the planks have it attached."],
  sections: [
    ["Waste depends on layout", "Planks running straight in a rectangular room waste little. Diagonal and herringbone patterns, narrow halls and many doorways waste more."],
    ["Before installation", "Many products require acclimating in the room and a flat, dry subfloor. Check the manufacturer's instructions for expansion gaps and moisture limits."],
  ],
  faq: [["Should closets be included?", "Yes, if they get the same floor. Add them as separate rows."], ["Can I use box coverage instead of plank size?", "Set planks per box to 1 and enter dimensions that multiply to the printed coverage."]],
  related: ["tile", "square-footage", "paint", "deck-board"],
  references: [link("https://nwfa.org/", "National Wood Flooring Association")],
});

import { link } from "./define";
import { bulkInputs } from "./bulk-inputs";
import { defineProject } from "./project";

export const mulchCalculator = defineProject({
  id: "mulch",
  category: "gardening",
  title: "Mulch Calculator",
  shortTitle: "Mulch",
  description: "Find how much mulch garden beds and tree rings need in cubic yards or liters-based bags, and compare bagged with bulk prices.",
  keywords: ["mulch calculator", "how much mulch do i need", "bags of mulch calculator", "mulch cubic yards"],
  icon: "ruler",
  diagram: "bed",
  inputs: bulkInputs({ size: ["20", "5"], depth: "3", density: "25", allowance: "5", allowanceLabel: "Extra for settling (%)", bag: "2", bagPrice: "4.5", bulkPrice: "40" }),
  formula: "Bags = area × depth × (1 + allowance) ÷ bag volume",
  explain: "The bed area times the mulch depth gives volume. Bags are rounded up from the total across all beds, avoiding a spare bag for every bed.",
  example: { title: "A 20 × 5 ft bed, 3 in deep", steps: ["100 ft² × 0.25 ft = 25 ft³.", "With 5% extra the order is 26.25 ft³, about 0.97 yd³."], result: "Buy 14 bags of 2 ft³." },
  howTo: ["Enter each bed; use circles for tree rings.", "Subtract the depth of old mulch that will stay.", "Check the bag volume, which varies by brand."],
  sections: [
    ["Depth and plant health", "Extension services commonly suggest a few inches of organic mulch for beds. Keep it pulled back from trunks and stems; piles against bark hold moisture and invite damage."],
    ["Weight is a rough figure", "Fresh, wet bark weighs far more than dry mulch. Use the weight only to judge whether a vehicle can carry it, and confirm with the seller."],
  ],
  faq: [["How many bags make a cubic yard?", "A cubic yard is 27 ft³, so 13.5 bags of 2 ft³."], ["Do I need to remove old mulch?", "Not always. Measure what remains and order only the difference."]],
  related: ["compost", "topsoil", "raised-bed-soil", "gravel"],
  references: [link("https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/mulching-for-soil-and-garden-health", "University of Minnesota Extension: mulch")],
});

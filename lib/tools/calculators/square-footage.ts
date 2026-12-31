import { link, select } from "./define";
import { areaRows, measure } from "./measure";
import { defineProject } from "./project";

export const squareFootageCalculator = defineProject({
  id: "square-footage",
  category: "construction",
  title: "Square Footage Calculator",
  shortTitle: "Square footage",
  description: "Add and subtract rectangles, triangles, circles and trapezoids to get square feet, square meters, yards, acres and an area-based cost.",
  keywords: ["square footage calculator", "square meter calculator", "area of a room calculator", "square feet of irregular shape"],
  icon: "ruler",
  popular: true,
  diagram: "room",
  inputs: [
    areaRows("Area", ["rectangle", "triangle", "circle", "trapezoid", "oval"], [{ length: "12", width: "15", operation: "add" }, { length: "10", width: "10", operation: "add" }], [select("operation", "Use as", [["add", "Add"], ["subtract", "Subtract"]])]),
    measure("pricePerArea", "Price", "pricePerArea", "0"),
  ],
  formula: "Total = sum of added shapes − sum of subtracted shapes",
  explain: "Each shape uses its standard area formula. Subtraction handles cut-outs such as kitchen islands, stairwells or garden beds.",
  example: { title: "A living room and a bedroom", steps: ["12 × 15 = 180 ft².", "10 × 10 = 100 ft²."], result: "The total is 280 ft², about 26.01 m²." },
  howTo: ["Break an irregular plan into simple shapes.", "Label each one and choose add or subtract.", "Enter a unit price to turn area into a cost."],
  sections: [
    ["Measuring for materials versus listings", "Material orders use the inside surface actually covered. Real estate and appraisal figures follow measurement standards that can count walls or exclude spaces, so the numbers may differ."],
    ["Triangles and trapezoids", "For a triangle use the height measured at a right angle to the base, not the sloping side. A trapezoid needs both parallel sides and the distance between them."],
  ],
  faq: [["How do I convert square feet to square meters?", "Multiply by 0.09290304 exactly. Both totals are shown."], ["Can I enter feet and inches?", "Use decimal feet: 12 ft 6 in is 12.5 ft."]],
  related: ["flooring", "tile", "paint", "sod"],
  references: [link("https://www.nist.gov/pml/special-publication-811", "NIST SP 811 unit conversion guide")],
});

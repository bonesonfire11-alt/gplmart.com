import { link } from "./define";
import { areaRows, measure, price, waste } from "./measure";
import { defineProject } from "./project";

export const sodCalculator = defineProject({
  id: "sod",
  category: "gardening",
  title: "Sod Calculator",
  shortTitle: "Sod",
  description: "Estimate sod rolls or slabs and pallets for irregular lawns with a cutting allowance, pallet price and delivery charge.",
  keywords: ["sod calculator", "how many pallets of sod", "turf rolls calculator", "sod square footage calculator"],
  icon: "ruler",
  diagram: "bed",
  inputs: [
    areaRows("Lawn", ["rectangle", "circle", "triangle", "area"], [{ length: "40", width: "25" }]),
    waste("5", "Cutting allowance (%)"),
    measure("rollCoverage", "Coverage per roll or slab", "area", "10"),
    measure("palletCoverage", "Coverage per pallet", "area", "450"),
    price("palletPrice", "Price per pallet", "250"),
    price("delivery", "Delivery fee", "75"),
  ],
  formula: "Pallets = ceil(area × (1 + allowance) ÷ pallet coverage)",
  explain: "Turf pieces and pallet sizes differ between farms, so both coverages are editable. The full-pallet cost assumes the farm does not sell part pallets.",
  example: { title: "A 40 × 25 ft lawn", steps: ["1,000 ft² plus 5% is 1,050 ft².", "That is 105 rolls of 10 ft².", "1,050 ÷ 450 rounds up to 3 pallets."], result: "Three pallets cost 825 including delivery at the example prices." },
  howTo: ["Measure turf areas only, leaving out beds and paving.", "Ask the farm for roll and pallet coverage.", "Add more allowance for curves."],
  sections: [
    ["Lay it quickly", "Stacked sod heats and dries. Prepare the soil first and arrange delivery for a day when the whole order can be laid and watered."],
    ["Part pallets", "If your supplier sells by the square foot, use the roll count and the leftover figure instead of rounding to full pallets."],
  ],
  faq: [["How much extra should I order?", "Straight lawns need little; curved edges and slopes need more."], ["Is pallet weight important?", "Yes. Fresh pallets are very heavy, so confirm unloading access."]],
  related: ["lawn-seed", "topsoil", "square-footage", "mulch"],
  references: [link("https://extension.umn.edu/garden-and-home/yard-and-garden/lawns-and-landscapes-in-minnesota/seeding-and-sodding-home-lawns", "University of Minnesota Extension: seeding and sodding lawns")],
});

import { link, select } from "./define";
import { areaRows, measure, price, waste } from "./measure";
import { percentInput } from "./shared";
import { defineProject } from "./project";

export const lawnSeedCalculator = defineProject({
  id: "lawn-seed",
  category: "gardening",
  title: "Lawn Seed Calculator",
  shortTitle: "Lawn seed",
  description: "Work out grass seed for a new lawn or overseeding from your seed label rate, with multiple areas, bags and leftover seed.",
  keywords: ["grass seed calculator", "lawn seed calculator", "overseeding calculator", "seed rate per 1000 sq ft"],
  icon: "ruler",
  diagram: "bed",
  inputs: [
    areaRows("Lawn", ["rectangle", "circle", "triangle", "area"], [{ length: "50", width: "40" }]),
    select("job", "Job", [["new", "New lawn"], ["overseed", "Overseeding"]]),
    measure("rate", "New lawn seeding rate", "perArea", "6", { help: "Copy from the seed label; species differ widely." }),
    percentInput("overseedPct", "Overseed rate as % of new lawn", "50", undefined, { visibleWhen: { inputId: "job", equals: "overseed" } }),
    waste("5", "Extra for spreading (%)"),
    measure("bagWeight", "Bag weight", "mass", "10"),
    price("bagPrice", "Price per bag", "45"),
  ],
  formula: "Seed = lawn area × rate × (1 + extra)",
  explain: "Seed labels give a weight per area. Overseeding applies a percentage of that rate because existing turf already covers part of the ground.",
  example: { title: "A new 50 × 40 ft lawn at 6 lb per 1,000 ft²", steps: ["2,000 ft² needs 12 lb.", "With 5% extra that is 12.6 lb."], result: "Buy two 10 lb bags." },
  howTo: ["Measure the areas to be seeded.", "Enter the label rate for your grass mix.", "Choose new lawn or overseeding."],
  sections: [
    ["Species matters", "Tall fescue, Kentucky bluegrass and warm-season grasses have very different seed sizes and rates. Coated seed also changes the weight required."],
    ["Timing and preparation", "Soil contact, temperature and watering affect establishment more than extra seed. Overseeding too heavily can crowd seedlings."],
  ],
  faq: [["How do metric rates work?", "Switch to metric and the rate is shown in grams per square meter."], ["Should I use the same rate for patches?", "Small bare patches are usually treated like a new lawn."]],
  related: ["sod", "topsoil", "compost", "square-footage"],
  references: [link("https://extension.umn.edu/garden-and-home/yard-and-garden/lawns-and-landscapes-in-minnesota/seeding-and-sodding-home-lawns", "University of Minnesota Extension: seeding and sodding lawns")],
});

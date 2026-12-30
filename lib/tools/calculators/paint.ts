import { link } from "./define";
import { count, measure, price, roomRows, waste } from "./measure";
import { defineProject } from "./project";

export const paintCalculator = defineProject({
  id: "paint",
  category: "home-improvement",
  title: "Paint Calculator",
  shortTitle: "Paint",
  description: "Calculate paint for several rooms with door and window deductions, coats and label coverage, then find the cheapest mix of can sizes.",
  keywords: ["paint calculator", "how much paint do i need", "paint calculator for multiple rooms", "gallons of paint for a room"],
  icon: "ruler",
  popular: true,
  diagram: "room",
  inputs: [
    roomRows([{ length: "12", width: "10", height: "8", doors: "1", windows: "1", ceiling: "no" }]),
    measure("doorArea", "Area deducted per door", "area", "21"),
    measure("windowArea", "Area deducted per window", "area", "15"),
    count("coats", "Number of coats", "2", { min: 1, max: 6 }),
    measure("coverage", "Coverage", "coverage", "350", { help: "Use the figure on the can for your surface." }),
    waste("5", "Extra for touch-ups (%)"),
    measure("largeSize", "Large container", "volume", "5", { help: "Use 0 to leave a size out." }),
    price("largePrice", "Large container price", "180"),
    measure("mediumSize", "Medium container", "volume", "1"),
    price("mediumPrice", "Medium container price", "45"),
    measure("smallSize", "Small container", "volume", "0.25"),
    price("smallPrice", "Small container price", "18"),
  ],
  formula: "Paint = (wall + ceiling − openings) × coats ÷ coverage × (1 + extra)",
  explain: "Wall area is the room perimeter times height. Each door and window removes the area you set. Every combination of your three container sizes is then compared to find the lowest price that covers the job.",
  example: { title: "A 12 × 10 ft room with 8 ft walls", steps: ["Walls are 352 ft²; a door and window remove 36 ft².", "316 ft² × 2 coats ÷ 350 = 1.81 gal.", "With 5% extra the need is about 1.90 gal."], result: "Two one-gallon cans are the cheapest way to cover it at the example prices." },
  howTo: ["Add each room and tick the ceiling where needed.", "Copy coverage from the paint you plan to buy.", "Enter the can sizes and prices your store actually sells."],
  sections: [
    ["When coverage drops", "Bare drywall, masonry, rough texture and large color changes absorb more paint. Primer is a separate product with its own coverage, so run it as a second estimate with one coat."],
    ["US and imperial gallons", "A US gallon is 3.79 liters and an imperial gallon is 4.55 liters. Coverage figures in ft² per gallon on US products refer to the US gallon; the imperial figure is shown only for reference."],
  ],
  faq: [["Why is buying a bigger can sometimes cheaper?", "Per-unit prices fall with size, so one large can may cost less than several small ones even with leftover paint."], ["Are trim and doors included?", "No. Estimate trim or door faces separately because they usually use a different finish."]],
  related: ["wallpaper", "drywall", "square-footage", "flooring"],
  references: [link("https://www.epa.gov/lead", "US EPA: lead paint safety before disturbing old coatings"), link("https://www.nist.gov/pml/special-publication-811", "NIST SP 811 unit conversion guide")],
});

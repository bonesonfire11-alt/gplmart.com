import { link } from "./define";
import { count, measure, price, roomRows, waste } from "./measure";
import { defineProject } from "./project";

export const drywallCalculator = defineProject({
  id: "drywall",
  category: "construction",
  title: "Drywall Calculator",
  shortTitle: "Drywall",
  description: "Estimate drywall or plasterboard sheets for multiple rooms, plus screws, joint compound, tape and total material cost.",
  keywords: ["drywall calculator", "plasterboard calculator", "how many sheets of drywall", "joint compound and screw calculator"],
  icon: "hard-hat",
  diagram: "room",
  inputs: [
    roomRows([{ length: "12", width: "12", height: "8", doors: "1", windows: "2", ceiling: "yes" }]),
    measure("doorArea", "Area deducted per door", "area", "21"),
    measure("windowArea", "Area deducted per window", "area", "15"),
    measure("sheetWidth", "Sheet width", "length", "4"),
    measure("sheetLength", "Sheet length", "length", "8"),
    waste("10"),
    price("sheetPrice", "Price per sheet", "14"),
    count("screwsPerSheet", "Screws per sheet", "32"),
    count("screwsPerBox", "Screws per box", "1000", { min: 1 }),
    price("screwPrice", "Price per screw box", "20"),
    measure("compoundPerSheet", "Compound per sheet", "volume", "0.3"),
    measure("bucketSize", "Compound pail size", "volume", "4.5"),
    price("compoundPrice", "Price per pail", "18"),
    measure("tapePerSheet", "Tape per sheet", "length", "12"),
    measure("tapeRoll", "Tape roll length", "length", "250"),
    price("tapePrice", "Price per tape roll", "5"),
  ],
  formula: "Sheets = (walls + ceiling − openings) × (1 + waste) ÷ sheet area",
  explain: "Board area is totaled across rooms before rounding to sheets. Fastener and finishing quantities scale from the sheet count using rates you can edit.",
  example: { title: "A 12 × 12 × 8 ft room with ceiling", steps: ["Walls are 384 ft², less 51 ft² of openings.", "Adding 144 ft² of ceiling gives 477 ft².", "With 10% waste, divide 524.7 by 32."], result: "Buy 17 sheets of 4 × 8 ft board." },
  howTo: ["Add each room and choose whether the ceiling is boarded.", "Set the sheet size you can carry and fit.", "Check screw spacing and finishing coverage for your products."],
  sections: [
    ["Larger sheets mean fewer joints", "Longer boards reduce taping but are heavier and may not fit through stairwells. Change the length to compare."],
    ["Special boards", "Fire-rated, moisture-resistant and ceiling boards may be required in particular locations. Count them as separate projects and follow local rules."],
  ],
  faq: [["Should I deduct openings?", "Deducting gives a leaner estimate. Set the areas to 0 if you expect offcuts to be unusable."], ["Are corner beads included?", "No. Count external corners and buy beads by length."]],
  related: ["paint", "insulation", "square-footage", "wallpaper"],
  references: [link("https://gypsum.org/", "Gypsum Association")],
});

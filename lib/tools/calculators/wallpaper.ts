import { link, rows, textField } from "./define";
import { count, measure, price } from "./measure";
import { defineProject } from "./project";

export const wallpaperCalculator = defineProject({
  id: "wallpaper",
  category: "home-improvement",
  title: "Wallpaper Calculator",
  shortTitle: "Wallpaper",
  description: "Count wallpaper rolls by the strip method for each wall, accounting for roll size, pattern repeat, trim allowance and spare rolls.",
  keywords: ["wallpaper calculator", "how many rolls of wallpaper", "wallpaper pattern repeat calculator", "wallpaper strips calculator"],
  icon: "ruler",
  diagram: "wall",
  inputs: [
    rows("walls", "Walls", "Wall", [textField("name", "Label"), measure("width", "Wall width", "length", "12"), measure("height", "Wall height", "length", "8")], [{ width: "12", height: "8" }, { width: "10", height: "8" }]),
    measure("rollWidth", "Roll width", "small", "20.5"),
    measure("rollLength", "Roll length", "length", "33"),
    measure("repeat", "Vertical pattern repeat", "small", "0", { help: "Use 0 for plain or random-match papers." }),
    measure("trim", "Trim allowance per strip", "small", "4"),
    count("spare", "Spare rolls", "1"),
    price("rollPrice", "Price per roll", "45"),
  ],
  formula: "Rolls = ceil(total strips ÷ whole strips per roll) + spare",
  explain: "Paper is hung as full-height strips. A pattern repeat lengthens each cut to the next full repeat, which can reduce how many strips one roll yields.",
  example: { title: "Walls of 12 ft and 10 ft, 8 ft high", steps: ["20.5 in rolls need 8 and 6 strips.", "Each strip is 8 ft 4 in, so a 33 ft roll yields 3.", "14 ÷ 3 rounds up to 5 rolls."], result: "Buy 6 rolls including one spare." },
  howTo: ["Measure each wall's full width.", "Copy roll size and repeat from the label.", "Keep a spare from the same batch."],
  sections: [
    ["Why area estimates fail", "Offcuts shorter than a wall cannot make a strip. Counting whole strips avoids the shortfall that a simple area division can cause."],
    ["Drop matches", "Half-drop or offset patterns can need extra length on alternate strips. Add a repeat to the trim allowance or ask the supplier."],
  ],
  faq: [["Are US double rolls handled?", "Yes. Enter the length actually on the roll you buy and its price."], ["Why are windows not deducted?", "Pieces around openings often cannot be reused while keeping the pattern aligned."]],
  related: ["paint", "square-footage", "drywall", "flooring"],
  references: [link("https://www.wallcoverings.org/page/HowtoEstimate", "Wallcoverings Association: how to estimate")],
});

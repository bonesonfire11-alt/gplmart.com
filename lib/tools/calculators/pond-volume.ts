import { link, select } from "./define";
import { measure } from "./measure";
import { moneyInput } from "./shared";
import { defineProject } from "./project";

const boxed = { inputId: "shape", equals: ["rectangle", "oval", "irregular"] };

export const pondVolumeCalculator = defineProject({
  id: "pond-volume",
  category: "gardening",
  title: "Pond Volume Calculator",
  shortTitle: "Pond volume",
  description: "Get garden or koi pond water volume, a liner size that allows for depth and overlap, and the pump flow for your turnover time.",
  keywords: ["pond volume calculator", "pond liner calculator", "pond gallons calculator", "pond pump size calculator"],
  icon: "ruler",
  diagram: "pool",
  inputs: [
    select("shape", "Pond shape", [["rectangle", "Rectangular"], ["round", "Round"], ["oval", "Oval"], ["irregular", "Irregular"]]),
    measure("length", "Length", "length", "10", { visibleWhen: boxed }),
    measure("width", "Width", "length", "6", { visibleWhen: boxed }),
    measure("diameter", "Diameter", "length", "8", { visibleWhen: { inputId: "shape", equals: "round" } }),
    moneyInput("shapeFactor", "Share of the bounding rectangle filled", "0.85", undefined, { min: 0.3, max: 1, visibleWhen: { inputId: "shape", equals: "irregular" } }),
    measure("averageDepth", "Average depth", "length", "2"),
    measure("maxDepth", "Maximum depth", "length", "3"),
    measure("overlap", "Liner overlap on each side", "length", "1"),
    moneyInput("turnoverHours", "Turn the water over every (hours)", "1", undefined, { max: 24 }),
  ],
  formula: "Volume = surface area × average depth; liner side = pond side + 2 × max depth + 2 × overlap",
  explain: "Volume uses average depth, but the liner must reach the deepest point. Pump flow is volume divided by the turnover time.",
  example: { title: "A 10 × 6 ft pond averaging 2 ft", steps: ["10 × 6 × 2 = 120 ft³, about 898 US gallons.", "With 3 ft maximum depth and 1 ft overlap, add 8 ft to each side."], result: "A liner of about 18 × 14 ft and roughly 900 gallons per hour." },
  howTo: ["Measure length and width at the widest points.", "Average several depth readings.", "Choose a turnover time suited to plants or fish."],
  sections: [
    ["Irregular outlines", "The default factor assumes the water covers 85% of its bounding rectangle. Adjust it, or split the pond into simple shapes, when the outline is very narrow or lobed."],
    ["Pump ratings", "Box ratings are usually measured with no lift. Check the pump curve at your waterfall height and allow for hose and filter losses."],
  ],
  faq: [["Do shelves matter?", "Yes, they reduce average depth. Estimate the shelf area and deep area separately for more accuracy."], ["How many fish can it hold?", "That depends on species, filtration and aeration, so no stocking number is given."]],
  related: ["pool-volume", "gravel", "square-footage", "mulch"],
  references: [link("https://www.nist.gov/pml/special-publication-811", "NIST SP 811 unit conversion guide")],
});

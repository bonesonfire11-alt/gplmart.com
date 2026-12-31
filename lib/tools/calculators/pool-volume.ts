import { link, select } from "./define";
import { measure, price } from "./measure";
import { defineProject } from "./project";

const when = (shapes: string[]) => ({ inputId: "shape", equals: shapes });

export const poolVolumeCalculator = defineProject({
  id: "pool-volume",
  category: "home-improvement",
  title: "Swimming Pool Volume Calculator",
  shortTitle: "Pool volume",
  description: "Calculate rectangular, round or oval pool capacity in US gallons, liters and cubic meters, with fill time and water cost.",
  keywords: ["pool volume calculator", "pool gallons calculator", "swimming pool capacity in liters", "how long to fill a pool"],
  icon: "ruler",
  diagram: "pool",
  inputs: [
    select("shape", "Pool shape", [["rectangle", "Rectangular"], ["round", "Round"], ["oval", "Oval"]]),
    measure("length", "Length", "length", "32", { visibleWhen: when(["rectangle", "oval"]) }),
    measure("width", "Width", "length", "16", { visibleWhen: when(["rectangle", "oval"]) }),
    measure("diameter", "Diameter", "length", "18", { visibleWhen: when(["round"]) }),
    measure("shallow", "Shallow water depth", "length", "3"),
    measure("deep", "Deep water depth", "length", "7"),
    measure("fillRate", "Fill flow per minute", "volume", "10"),
    price("waterPrice", "Water price per m³ or 1,000 gal", "8"),
  ],
  formula: "Volume = surface area × (shallow depth + deep depth) ÷ 2",
  explain: "An oval is treated as an ellipse, π ÷ 4 of its bounding rectangle. Averaging the two depths suits a steadily sloping floor.",
  example: { title: "A 32 × 16 ft pool, 3 to 7 ft deep", steps: ["The average depth is 5 ft.", "32 × 16 × 5 = 2,560 ft³.", "Each ft³ holds 7.48 US gallons."], result: "The pool holds about 19,150 US gallons, or 72,490 liters." },
  howTo: ["Measure inside the pool at water level.", "Use water depth, not wall height.", "Time a known container to estimate your hose flow."],
  sections: [
    ["Irregular pools", "Split kidney or freeform pools into simple parts and add the results. Steps, benches and ledges reduce the true capacity below the geometric figure."],
    ["Using the number for chemicals", "Dosing errors follow volume errors. Test the water and follow the product label rather than dosing from an estimate alone."],
  ],
  faq: [["What if the depth changes abruptly?", "Calculate the shallow and deep sections separately, weighted by their areas."], ["Is a water meter more accurate?", "Yes. A meter reading during filling gives the best measured volume."]],
  related: ["pond-volume", "square-footage", "concrete", "paver"],
  references: [link("https://www.cdc.gov/healthy-swimming/about/", "CDC: healthy swimming")],
});

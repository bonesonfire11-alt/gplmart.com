import { link, rows, select, textField } from "./define";
import { count, measure, price, waste } from "./measure";
import { defineProject } from "./project";

const on = (...shapes: string[]) => ({ inputId: "shape", equals: shapes });

export const concreteCalculator = defineProject({
  id: "concrete",
  category: "construction",
  title: "Concrete Calculator",
  shortTitle: "Concrete",
  description: "Estimate concrete for slabs, round pads, footings, columns and walls in one project, with cubic yards and meters, bag counts and ready-mix cost.",
  keywords: ["concrete calculator", "how many bags of concrete", "concrete slab calculator", "cubic yards of concrete", "footing and column concrete"],
  icon: "hard-hat",
  popular: true,
  diagram: "slab",
  inputs: [
    rows("pours", "Pours", "Pour", [
      textField("name", "Label"),
      select("shape", "Element", [["slab", "Rectangular slab"], ["round", "Circular slab"], ["footing", "Footing"], ["column", "Round column"], ["wall", "Wall"]]),
      measure("length", "Length", "length", "10", { visibleWhen: on("slab", "footing", "wall") }),
      measure("width", "Width", "length", "10", { visibleWhen: on("slab") }),
      measure("diameter", "Slab diameter", "length", "10", { visibleWhen: on("round") }),
      measure("columnDiameter", "Column diameter", "small", "12", { visibleWhen: on("column") }),
      measure("footingWidth", "Footing width", "small", "16", { visibleWhen: on("footing") }),
      measure("height", "Height", "length", "4", { visibleWhen: on("column", "wall") }),
      measure("thickness", "Thickness or depth", "small", "4", { visibleWhen: on("slab", "round", "footing", "wall") }),
      count("quantity", "Identical copies", "1"),
    ], [{ shape: "slab", length: "10", width: "10", thickness: "4", quantity: "1" }]),
    waste("10"),
    measure("bagYield", "Yield of one bag", "capacity", "0.6", { help: "Read it from the bag. An 80 lb bag is commonly about 0.6 ft³." }),
    price("bagPrice", "Price per bag", "6.5"),
    measure("bulkPrice", "Ready-mix price", "pricePerVolume", "160"),
    price("delivery", "Ready-mix delivery or short-load fee", "0"),
  ],
  formula: "Volume = area × thickness (columns: π × d² ÷ 4 × height); bags = volume × (1 + waste) ÷ bag yield",
  explain: "Each pour is calculated as a simple solid and multiplied by its number of copies. The volumes are added before the waste allowance, so bags are rounded up once for the whole project.",
  example: { title: "A 10 × 10 ft slab, 4 in thick", steps: ["100 ft² × 0.333 ft = 33.33 ft³.", "A 10% allowance gives 36.67 ft³, or 1.36 yd³.", "36.67 ÷ 0.6 ft³ per bag = 61.1."], result: "Buy 62 bags, or order about 1.36 cubic yards of ready-mix." },
  howTo: ["Add a row for every slab, footing, column or wall.", "Measure the thickness where the ground is lowest as well as highest, and use a realistic average.", "Enter the yield and price from the product you will buy.", "Compare the bag and ready-mix totals."],
  sections: [
    ["Bags or ready-mix", "Dozens of bags mean heavy mixing and a real risk of cold joints if placement stops. Ready-mix suppliers often have minimum orders or short-load fees, so enter the delivery charge to compare honestly."],
    ["Why order extra", "Uneven subgrade, spillage and forms that bow all consume concrete. Running short during a pour is far more costly than a small surplus, but the right allowance depends on the site."],
  ],
  faq: [["Does this tell me how thick a slab should be?", "No. Thickness, reinforcement, footing depth and base preparation depend on loads, soil, frost and local code."], ["How are L-shaped slabs handled?", "Split them into rectangles and add one row for each."]],
  related: ["gravel", "square-footage", "concrete-block", "mortar"],
  references: [link("https://www.nist.gov/pml/special-publication-811", "NIST SP 811 unit conversion guide"), link("https://www.concrete.org/tools/frequentlyaskedquestions.aspx", "American Concrete Institute FAQ")],
});

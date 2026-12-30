import { link } from "./define";
import { areaRows, count, measure, price, waste } from "./measure";
import { defineProject } from "./project";

export const tileCalculator = defineProject({
  id: "tile",
  category: "home-improvement",
  title: "Tile Calculator",
  shortTitle: "Tile",
  description: "Work out how many tiles and boxes several floors or walls need from tile size, grout joint and waste, with material and installation cost.",
  keywords: ["tile calculator", "how many tiles do i need", "tile box calculator", "bathroom tile calculator with grout"],
  icon: "ruler",
  diagram: "tile",
  inputs: [
    areaRows("Room", ["rectangle", "triangle", "circle", "area"], [{ length: "10", width: "10" }]),
    measure("tileLength", "Tile length", "small", "12"),
    measure("tileWidth", "Tile width", "small", "12"),
    measure("joint", "Grout joint", "small", "0.125"),
    count("perBox", "Tiles per box", "10", { min: 1 }),
    waste("10", "Cuts and breakage (%)"),
    price("boxPrice", "Price per box", "30"),
    measure("installPrice", "Installation price", "pricePerArea", "0"),
  ],
  formula: "Tiles = area × (1 + waste) ÷ ((length + joint) × (width + joint))",
  explain: "Each tile effectively covers its own face plus one joint in each direction. Tiles are rounded up, then boxes are rounded up from the tile count.",
  example: { title: "A 10 × 10 ft floor with 12 in tiles", steps: ["With a 1/8 in joint each tile covers about 1.021 ft².", "110 ft² including waste ÷ 1.021 = 107.7, so 108 tiles."], result: "At 10 tiles per box, buy 11 boxes." },
  howTo: ["Enter each surface as its own row.", "Use the actual tile size on the carton, which can differ from the nominal size.", "Raise waste for diagonal layouts, large formats and many cuts."],
  sections: [
    ["Grout joints change the count slightly", "On large tiles the joint barely matters. On mosaics or small tiles it can remove a noticeable number of pieces, which is why it is part of the formula."],
    ["Keep spares from the same lot", "Shade and caliber vary between production runs. Check lot numbers on delivery and keep a few full tiles for later repairs."],
  ],
  faq: [["Does this include grout and adhesive?", "No. Their use depends on trowel size, tile thickness and joint depth; follow the product coverage tables."], ["How much waste for herringbone?", "Layouts with many angled cuts often need 15% or more. Confirm with your installer."]],
  related: ["flooring", "square-footage", "paver", "drywall"],
  references: [link("https://tcnatile.com/resource-center/faq/", "Tile Council of North America: FAQs")],
});

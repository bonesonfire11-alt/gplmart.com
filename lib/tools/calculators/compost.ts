import { link, select } from "./define";
import { areaRows, measure, price, waste } from "./measure";
import { percentInput } from "./shared";
import { defineProject } from "./project";

export const compostCalculator = defineProject({
  id: "compost",
  category: "gardening",
  title: "Compost Volume Calculator",
  shortTitle: "Compost",
  description: "Calculate compost for a surface top-dressing or as a percentage mixed into the soil, with volume, weight, bags and bulk cost.",
  keywords: ["compost calculator", "how much compost to add to soil", "lawn top dressing calculator", "compost volume calculator"],
  icon: "ruler",
  diagram: "bed",
  inputs: [
    areaRows("Area", ["rectangle", "circle", "triangle", "area"], [{ length: "20", width: "10" }]),
    select("method", "Application", [["surface", "Spread a layer on top"], ["amend", "Mix into existing soil"]]),
    measure("depth", "Layer depth, or depth of soil worked", "small", "2"),
    percentInput("sharePct", "Compost share of the mix (%)", "25", undefined, { visibleWhen: { inputId: "method", equals: "amend" } }),
    waste("5", "Extra for spreading losses (%)"),
    measure("density", "Density", "density", "37", { help: "Moisture changes compost weight considerably." }),
    measure("bagSize", "Bag volume", "capacity", "1"),
    price("bagPrice", "Price per bag", "6"),
    measure("bulkPrice", "Bulk price", "pricePerVolume", "45"),
    price("delivery", "Bulk delivery fee", "0"),
  ],
  formula: "Compost = area × depth × share × (1 + extra)",
  explain: "For a surface layer the share is 100%. For amending, only the compost proportion of the worked depth needs to be bought.",
  example: { title: "A 2 in layer on a 20 × 10 ft bed", steps: ["200 ft² × 0.167 ft = 33.3 ft³.", "With 5% extra the need is 35 ft³."], result: "Buy 35 bags of 1 ft³, or about 1.3 yd³ in bulk." },
  howTo: ["Choose top-dressing or mixing in.", "For lawns use a thin layer such as a quarter to half inch.", "For amending, enter how deep you will work the soil and the share of compost."],
  sections: [
    ["More is not always better", "Very high compost rates can leave excess phosphorus or salts and beds that shrink as material decomposes. A soil test helps decide how much is useful."],
    ["Finished compost only", "Finished compost is dark, crumbly and smells earthy. Unfinished material can tie up nitrogen or harm seedlings."],
  ],
  faq: [["How much does compost weigh?", "It varies with moisture and ingredients, so the density is editable."], ["Is compost the same as mulch?", "No. Compost is mainly a soil amendment; mulch is a protective surface cover."]],
  related: ["topsoil", "mulch", "raised-bed-soil", "lawn-seed"],
  references: [link("https://www.epa.gov/recycle/composting-home", "US EPA: composting at home")],
});

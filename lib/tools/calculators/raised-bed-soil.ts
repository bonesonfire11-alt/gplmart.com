import { link } from "./define";
import { areaRows, count, measure, price } from "./measure";
import { percentInput } from "./shared";
import { defineProject } from "./project";

export const raisedBedSoilCalculator = defineProject({
  id: "raised-bed-soil",
  category: "gardening",
  title: "Raised Bed Soil Calculator",
  shortTitle: "Raised bed soil",
  description: "Fill one or many raised beds: get total soil volume and the bags of topsoil, compost and aeration material for your own blend.",
  keywords: ["raised bed soil calculator", "soil for raised garden bed", "raised bed soil mix calculator", "bags of soil for planter"],
  icon: "ruler",
  diagram: "bed",
  inputs: [
    areaRows("Bed", ["rectangle", "circle"], [{ length: "8", width: "4", depth: "12", quantity: "2" }], [measure("depth", "Fill depth", "small", "12"), count("quantity", "Beds of this size", "1")]),
    percentInput("topsoilPct", "Topsoil share (%)", "60"),
    percentInput("compostPct", "Compost share (%)", "30"),
    percentInput("aerationPct", "Aeration material share (%)", "10"),
    percentInput("settlePct", "Settling allowance (%)", "10"),
    measure("bagSize", "Bag volume", "capacity", "1.5"),
    price("bagPrice", "Average price per bag", "7"),
  ],
  formula: "Component volume = bed area × depth × beds × (1 + settling) × component share",
  explain: "Inside bed dimensions give the fill volume. The three shares must total 100%, and each component is rounded up to whole bags separately.",
  example: { title: "Two 8 × 4 ft beds, 12 in deep", steps: ["The beds hold 64 ft³; 10% settling makes 70.4 ft³.", "A 60/30/10 mix needs 42.2, 21.1 and 7.0 ft³."], result: "Buy 29 topsoil, 15 compost and 5 aeration bags of 1.5 ft³." },
  howTo: ["Measure inside the frame, not outside.", "Add a row for each bed size.", "Adjust the blend for your crops and climate."],
  sections: [
    ["Tall beds", "Deep beds need not be filled entirely with blended mix. If coarse material is used at the bottom, enter only the depth you are filling with soil."],
    ["Expect settling", "Fresh blends rich in organic matter drop during the first season. A yearly top-up with compost keeps the bed full."],
  ],
  faq: [["What mix is best?", "There is no universal recipe. The default is only a starting point you can change."], ["Can I use premixed soil?", "Set topsoil to 100% and the other shares to 0, then enter the mix's bag size and price."]],
  related: ["topsoil", "compost", "mulch", "square-footage"],
  references: [link("https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/raised-bed-gardens", "University of Minnesota Extension: raised bed gardens")],
});

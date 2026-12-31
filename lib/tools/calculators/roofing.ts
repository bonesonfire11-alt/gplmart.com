import { link, select } from "./define";
import { areaRows, measure, price, waste } from "./measure";
import { moneyInput } from "./shared";
import { defineProject } from "./project";

export const roofingCalculator = defineProject({
  id: "roofing",
  category: "construction",
  title: "Roofing Material Calculator",
  shortTitle: "Roofing",
  description: "Turn building footprint and roof pitch into sloped area, roofing squares, shingle bundles or sheets, underlayment and material cost.",
  keywords: ["roofing calculator", "shingle calculator", "roof area with pitch", "roofing squares and bundles"],
  icon: "hard-hat",
  diagram: "roof",
  inputs: [
    areaRows("Roof section", ["rectangle"], [{ length: "40", width: "30" }]),
    measure("overhang", "Eave overhang on each side", "length", "1"),
    select("pitchMode", "Pitch entered as", [["rise", "Rise per 12 of run"], ["degrees", "Degrees"]]),
    moneyInput("rise", "Rise per 12", "6", undefined, { max: 36, step: 0.5, visibleWhen: { inputId: "pitchMode", equals: "rise" } }),
    moneyInput("degrees", "Pitch in degrees", "26.57", undefined, { max: 72, visibleWhen: { inputId: "pitchMode", equals: "degrees" } }),
    measure("coverage", "Coverage per bundle or sheet", "area", "33.3"),
    waste("10"),
    price("unitPrice", "Price per bundle or sheet", "40"),
    measure("underlayRoll", "Underlayment roll coverage", "area", "400", { help: "Use 0 to skip." }),
    price("underlayPrice", "Price per roll", "60"),
  ],
  formula: "Roof area = footprint with overhangs × √(1 + (rise ÷ 12)²)",
  explain: "A sloped surface is longer than its flat footprint. For equal pitches, the same multiplier applies to gable and hip roofs, although hips waste more material.",
  example: { title: "A 40 × 30 ft house with 1 ft overhangs at 6 in 12", steps: ["The footprint is 42 × 32 = 1,344 ft².", "The pitch multiplier is 1.118, giving 1,503 ft².", "With 10% waste: 1,653 ft² ÷ 33.3."], result: "Buy 50 bundles, about 16.5 squares." },
  howTo: ["Enter each rectangular footprint under the roof.", "Set pitch and overhang.", "Use the coverage on your shingle bundle or sheet."],
  sections: [
    ["Work from the ground or drawings", "Roof work carries a serious fall risk. Use plans, ground measurements or a professional roof report unless you are trained and equipped for access."],
    ["Items counted separately", "Ridge caps, starter strips, drip edge, flashing, vents and fasteners are not included. Metal sheets need overlap built into the coverage figure."],
  ],
  faq: [["What is a roofing square?", "100 square feet of roof surface."], ["Does this say my roof can take a new layer?", "No. It does not assess structure, condition or code."]],
  related: ["insulation", "square-footage", "deck-board", "drywall"],
  references: [link("https://www.osha.gov/fall-protection", "OSHA: fall protection")],
});

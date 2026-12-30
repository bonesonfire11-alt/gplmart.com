import { defineTool, link, rows, select, textField } from "./define";
import { countInput, currencyInput, moneyInput } from "./shared";

export const unitPriceCalculator = defineTool({
  id: "unit-price",
  category: "mathematics",
  title: "Unit Price Calculator",
  shortTitle: "Unit price",
  description: "Compare up to eight package sizes across grams, ounces, pounds, liters, gallons or item counts and see which gives the best value.",
  keywords: ["unit price calculator", "price per ounce calculator", "compare package sizes", "price per 100g calculator"],
  icon: "shopping-cart",
  inputs: [
    currencyInput(),
    rows("items", "Products", "Product", [
      textField("name", "Label"),
      moneyInput("price", "Price", "1"),
      moneyInput("quantity", "Size of one pack", "1"),
      select("unit", "Unit", [["g", "grams"], ["kg", "kilograms"], ["oz", "ounces"], ["lb", "pounds"], ["ml", "milliliters"], ["l", "liters"], ["floz", "US fluid ounces"], ["gal", "US gallons"], ["item", "items"]]),
      countInput("packs", "Packs for this price", "1", undefined, { min: 1 }),
    ], [
      { name: "Small bag", price: "3.49", quantity: "500", unit: "g", packs: "1" },
      { name: "Large bag", price: "7.99", quantity: "1.2", unit: "kg", packs: "1" },
    ], { minRows: 2, maxRows: 8 }),
  ],
  formula: "Unit price = price ÷ (pack size × packs, converted to a common unit)",
  explain: "Weights are converted to grams and volumes to milliliters, then shown per 100 units. Counted goods are priced per item.",
  example: { title: "500 g for 3.49 or 1.2 kg for 7.99", steps: ["The small bag is 0.698 per 100 g.", "The large bag is about 0.666 per 100 g."], result: "The large bag is about 4.6% cheaper per gram." },
  howTo: ["Enter the shelf price after any coupon that applies.", "Use the net weight or volume printed on the pack.", "Set packs for multipacks and multi-buy offers."],
  sections: [
    ["Weight and volume do not mix", "Comparing ounces of weight with fluid ounces would require each product's density, so the calculator asks you to compare like with like."],
    ["The cheapest unit is not always the best purchase", "A larger pack costs more today and only saves money if it is used before it spoils. Consider drained weight, concentration and quality too."],
  ],
  faq: [["Are gallons US or imperial?", "US gallons and US fluid ounces. Imperial units are about 20% larger for gallons."], ["Does it include tax?", "Only if you include tax in the prices entered."]],
  related: ["discount", "ratio", "percentage", "tip"],
  articles: [link("/blog/best-budgeting-apps-ranked", "Best budgeting apps, ranked")],
  references: [link("https://www.nist.gov/pml/special-publication-811", "NIST SP 811 unit conversion guide")],
});

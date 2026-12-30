import { defineTool, link, select } from "./define";
import { countInput, currencyInput, moneyInput, percentInput } from "./shared";

export const tipCalculator = defineTool({
  id: "tip",
  category: "finance",
  title: "Tip Calculator",
  shortTitle: "Tip",
  description: "Work out a tip before or after tax, split the bill to the exact cent and round up each share or the total without losing track of the extra.",
  keywords: ["tip calculator", "split bill calculator", "tip on pre tax amount", "round up tip calculator"],
  icon: "receipt",
  inputs: [
    currencyInput(),
    moneyInput("bill", "Bill before tax", "84"),
    moneyInput("tax", "Tax on the receipt", "7"),
    percentInput("tipPct", "Tip (%)", "18"),
    select("basis", "Calculate tip on", [["pre", "Amount before tax"], ["post", "Amount including tax"]]),
    countInput("people", "People splitting", "3", undefined, { min: 1, max: 500 }),
    select("rounding", "Rounding", [["none", "Exact to the cent"], ["person", "Round each share up"], ["total", "Round the total up"]]),
  ],
  formula: "Total = bill + tax + tip base × tip rate",
  explain: "The split is done in whole cents so shares always add up to the total. Any amount added by rounding is included in the reported tip.",
  example: { title: "84 bill, 7 tax, 18% tip, three people", steps: ["The tip on 84 is 15.12.", "The total is 106.12."], result: "One person pays 35.38 and two pay 35.37." },
  howTo: ["Enter the food and drink subtotal and the tax line separately.", "Pick the tip base and rate.", "Choose how to round, then read the share."],
  sections: [
    ["Before or after tax", "Tipping on the pre-tax subtotal is a common convention in the US, but either choice is a custom rather than a rule. The difference grows with the local tax rate."],
    ["Check for a service charge", "Some restaurants add service or gratuity automatically, especially for large parties and outside the US. If it is already on the bill, set the tip to zero or to any amount you want to add."],
  ],
  faq: [["How much should I tip?", "Customs differ widely by country and service. The table compares common rates without recommending one."], ["Can people pay unequal amounts?", "This splits evenly. Calculate separate orders individually for an itemized split."]],
  related: ["percentage", "discount", "sales-tax", "unit-price"],
  articles: [link("/blog/best-budgeting-apps-ranked", "Best budgeting apps, ranked")],
  references: [link("https://www.irs.gov/taxtopics/tc761", "IRS: tips versus service charges")],
});

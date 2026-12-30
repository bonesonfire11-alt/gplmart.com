import { defineTool, link, select } from "./define";
import { currencyInput, moneyInput, percentInput } from "./shared";

export const inflationCalculator = defineTool({
  id: "inflation",
  category: "finance",
  title: "Inflation Calculator",
  shortTitle: "Inflation",
  description: "Project a future price or convert a future amount into today's money using your own inflation rate, with side-by-side rate scenarios.",
  keywords: ["inflation calculator", "future cost calculator", "purchasing power calculator", "custom inflation rate calculator"],
  icon: "percent",
  inputs: [
    currencyInput(),
    select("mode", "Question", [["future", "What will today's amount cost later?"], ["today", "What is a future amount worth today?"]]),
    moneyInput("amount", "Amount", "1000"),
    percentInput("ratePct", "Average annual inflation (%)", "3", "Negative values model falling prices.", { min: -50 }),
    moneyInput("years", "Years", "10", undefined, { max: 200, step: 1 }),
  ],
  formula: "Future cost = amount × (1 + rate)^years; today's value = amount ÷ (1 + rate)^years",
  explain: "Inflation compounds like interest. The same factor scales a price upward or discounts future money back to current purchasing power.",
  example: { title: "1,000 over 10 years at 3%", steps: ["The price factor is 1.03^10 = 1.3439.", "A 1,000 purchase would cost about 1,343.92."], result: "1,000 kept as cash would buy what about 744.09 buys today." },
  howTo: ["Choose the direction of the question.", "Enter an average rate: a central bank target or your own estimate.", "Check the higher and lower scenarios."],
  sections: [
    ["Why there is no built-in price index", "Official indexes differ by country and are revised and extended every month. For a historical conversion between two past years, use your statistics agency's calculator. This tool is for scenarios about rates you choose."],
    ["Your own inflation may differ", "A headline index averages a broad basket. Rent, tuition, insurance or medical costs can rise much faster or slower than that average, so use a specific rate when planning a specific expense."],
  ],
  faq: [["What is the rule of 72?", "Dividing 72 by the rate gives a quick estimate of years for prices to double. The result shown uses the exact logarithm."], ["Does this convert currencies?", "No. The currency only changes formatting."]],
  related: ["savings-goal", "compound-interest", "percentage", "roi"],
  articles: [link("/blog/best-budgeting-apps-ranked", "Best budgeting apps, ranked")],
  references: [link("https://www.bls.gov/data/inflation_calculator.htm", "US Bureau of Labor Statistics CPI inflation calculator")],
  disclaimer: "A scenario tool, not an inflation forecast.",
});

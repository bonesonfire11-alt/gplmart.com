import { defineTool, link } from "./define";
import { currencyInput, moneyInput } from "./shared";

export const roiCalculator = defineTool({
  id: "roi",
  category: "finance",
  title: "ROI Calculator",
  shortTitle: "ROI",
  description: "Measure return on investment including income and costs, then annualize it so investments held for different periods can be compared.",
  keywords: ["roi calculator", "return on investment calculator", "annualized roi calculator", "investment gain calculator"],
  icon: "trending-up",
  inputs: [
    currencyInput(),
    moneyInput("invested", "Amount invested", "10000"),
    moneyInput("finalValue", "Final or sale value", "13000"),
    moneyInput("income", "Income received", "500", "Dividends, rent or interest."),
    moneyInput("costs", "Extra costs", "200", "Fees, commissions and improvements."),
    moneyInput("years", "Holding period in years", "3", undefined, { required: false }),
  ],
  formula: "ROI = (final value + income − invested − costs) ÷ (invested + costs) × 100",
  explain: "Costs are added to the cost basis and income is added to what came back. Annualized ROI takes the money multiple to the power of 1 ÷ years, minus one.",
  example: { title: "A three-year investment", steps: ["Cost basis: 10,000 + 200 = 10,200.", "Returned: 13,000 + 500 = 13,500.", "Gain 3,300 ÷ 10,200 = 32.35%."], result: "Annualized, that is about 9.79% a year." },
  howTo: ["Enter the purchase amount and what it is worth or sold for.", "Include income and costs so the figure is not flattering.", "Add the holding period to compare with other choices."],
  sections: [
    ["Total ROI can mislead", "A 40% return over ten years is weaker per year than 15% over one year. Annualizing puts different holding periods on the same footing, though it says nothing about risk or how uneven the journey was."],
    ["Cash added along the way", "This calculation assumes money goes in at the start. If you invested in stages or withdrew cash, an internal rate of return that uses dates is the appropriate measure."],
  ],
  faq: [["Can ROI be negative?", "Yes. It is negative whenever value plus income is below the total cost."], ["Should I include tax?", "For an after-tax figure, subtract estimated tax from the final value or add it to costs."]],
  related: ["compound-interest", "profit-margin", "roas", "inflation"],
  articles: [link("/blog/best-budgeting-apps-ranked", "Best budgeting apps, ranked")],
  references: [link("https://www.investor.gov/introduction-investing/investing-basics/glossary/return-investment-roi", "Investor.gov: return on investment")],
});

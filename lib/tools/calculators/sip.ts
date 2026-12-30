import { defineTool, link } from "./define";
import { countInput, currencyInput, moneyInput, percentInput } from "./shared";

export const sipCalculator = defineTool({
  id: "sip",
  category: "finance",
  title: "SIP Calculator",
  shortTitle: "SIP",
  description: "Estimate the value of a systematic investment plan with an optional yearly step-up, and compare it with a flat contribution and other returns.",
  keywords: ["sip calculator", "step up sip calculator", "systematic investment plan calculator", "monthly investment return calculator"],
  icon: "bar-chart",
  inputs: [
    currencyInput("INR"),
    moneyInput("monthly", "Monthly investment", "10000"),
    percentInput("returnPct", "Expected annual return (%)", "12", "An assumption you choose, not a promise.", { max: 50 }),
    countInput("years", "Years", "10", undefined, { min: 1, max: 60 }),
    percentInput("stepUpPct", "Yearly step-up (%)", "0", "How much the monthly amount rises each year."),
  ],
  formula: "Each month: value = (value + instalment) × (1 + r ÷ 12); instalment rises by the step-up every 12 months",
  explain: "Instalments are assumed at the start of each month, the usual convention for SIP illustrations. With a step-up there is a different instalment each year, so the value is accumulated month by month.",
  example: { title: "10,000 a month for 10 years at 12%", steps: ["The monthly rate is 1% and there are 120 instalments.", "Total invested is 1,200,000.", "Future value = 10,000 × ((1.01^120 − 1) ÷ 0.01) × 1.01."], result: "The estimated value is about 2,323,391." },
  howTo: ["Enter the first monthly instalment.", "Choose a return assumption and compare the rows four points lower and higher.", "Add a step-up if you plan to invest more as income grows."],
  sections: [
    ["What a step-up changes", "Raising the instalment each year adds money that also has time to compound. The effect depends mostly on the extra amount invested, so compare the invested total as well as the final value."],
    ["Returns are not smooth", "Market funds do not earn the same amount every month. Two plans with the same average can end very differently depending on the order of good and bad years. Treat one result as an illustration and check the lower-return row."],
  ],
  faq: [["Can I use SIP math outside India?", "Yes. It is ordinary monthly investing, also called dollar-cost or pound-cost averaging. Pick your currency; no exchange conversion is applied."], ["Are expense ratios and taxes deducted?", "No. Reduce the return assumption by expected fund costs."]],
  related: ["compound-interest", "savings-goal", "roi", "inflation"],
  articles: [link("/blog/best-budgeting-apps-ranked", "Best budgeting apps, ranked")],
  references: [link("https://www.investor.gov/introduction-investing/investing-basics/glossary/dollar-cost-averaging", "Investor.gov: dollar-cost averaging")],
  disclaimer: "Not investment advice. Market-linked investments can lose money.",
});

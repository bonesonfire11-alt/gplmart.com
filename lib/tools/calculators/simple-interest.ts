import { defineTool, link, select } from "./define";
import { currencyInput, moneyInput, percentInput } from "./shared";

export const simpleInterestCalculator = defineTool({
  id: "simple-interest",
  category: "finance",
  title: "Simple Interest Calculator",
  shortTitle: "Simple interest",
  description: "Solve simple interest for the interest, principal, rate or time, with years, months or days and a choice of 365-day or 360-day basis.",
  keywords: ["simple interest calculator", "principal rate time calculator", "daily simple interest", "360 day interest calculator"],
  icon: "percent",
  inputs: [
    currencyInput(),
    select("solveFor", "Solve for", [["interest", "Interest"], ["principal", "Principal"], ["rate", "Annual rate"], ["time", "Time"]]),
    moneyInput("principal", "Principal", "10000", undefined, { visibleWhen: { inputId: "solveFor", equals: ["interest", "rate", "time"] } }),
    percentInput("ratePct", "Annual rate (%)", "6", undefined, { max: 1000, visibleWhen: { inputId: "solveFor", equals: ["interest", "principal", "time"] } }),
    moneyInput("time", "Time", "3", undefined, { visibleWhen: { inputId: "solveFor", equals: ["interest", "principal", "rate"] } }),
    moneyInput("interest", "Interest amount", "1800", undefined, { visibleWhen: { inputId: "solveFor", equals: ["principal", "rate", "time"] } }),
    select("timeUnit", "Time unit", [["years", "Years"], ["months", "Months"], ["days", "Days"]]),
    select("dayBasis", "Days in a year", [["365", "365 (actual)"], ["360", "360 (commercial)"]], undefined, { visibleWhen: { inputId: "timeUnit", equals: "days" } }),
  ],
  formula: "I = P × r × t",
  explain: "P is principal, r is the annual rate as a decimal and t is time in years. Rearranging the same equation solves for any one missing value.",
  example: { title: "10,000 at 6% for 3 years", steps: ["r = 0.06 and t = 3.", "I = 10,000 × 0.06 × 3 = 1,800."], result: "The total amount is 11,800." },
  howTo: ["Choose which value is unknown.", "Enter the other three; time can be years, months or days.", "For day counts, match the 360 or 365 day basis in your agreement."],
  sections: [
    ["Where simple interest is used", "Short-term notes, some vehicle loans, late-payment clauses and classroom problems commonly use it. Interest is charged on the original principal only, so it grows by the same amount each period, unlike compound interest."],
    ["The 360-day convention", "Dividing by 360 instead of 365 makes each day slightly more expensive. On 90 days at 8% on 5,000, the commercial year gives 100.00 while a 365-day year gives about 98.63."],
  ],
  faq: [["Can the time be a fraction of a year?", "Yes. Six months is 0.5 years, or choose months and enter 6."], ["Does it handle payments made during the term?", "No. Use the loan calculator for an amortizing loan with monthly payments."]],
  related: ["compound-interest", "loan-emi", "roi", "percentage"],
  articles: [link("/blog/best-budgeting-apps-ranked", "Best budgeting apps, ranked")],
  references: [link("https://www.investor.gov/introduction-investing/investing-basics/glossary/simple-interest", "Investor.gov: simple interest")],
});

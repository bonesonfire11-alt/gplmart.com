import { article, defineTool, link, select } from "./define";
import { countInput, currencyInput, moneyInput, percentInput } from "./shared";

export const creditCardPayoffCalculator = defineTool({
  id: "credit-card-payoff",
  category: "finance",
  title: "Credit Card Payoff Calculator",
  shortTitle: "Card payoff",
  description: "See how long a card balance takes to clear with a fixed payment, find the payment for a target date or model minimum payments only.",
  keywords: ["credit card payoff calculator", "credit card interest calculator", "minimum payment calculator", "months to pay off credit card"],
  icon: "dollar",
  inputs: [
    currencyInput(),
    moneyInput("balance", "Card balance", "5000"),
    percentInput("aprPct", "APR (%)", "24"),
    select("mode", "Repayment plan", [["payment", "Fixed monthly payment"], ["months", "Pay off by a target"], ["minimum", "Minimum payments only"]]),
    moneyInput("payment", "Monthly payment", "250", undefined, { visibleWhen: { inputId: "mode", equals: "payment" } }),
    countInput("months", "Target months", "24", undefined, { min: 1, max: 600, visibleWhen: { inputId: "mode", equals: "months" } }),
    percentInput("minPct", "Minimum: % of balance, plus interest", "1", "Check your card agreement for its formula.", { visibleWhen: { inputId: "mode", equals: "minimum" } }),
    moneyInput("minFloor", "Minimum payment floor", "35", undefined, { visibleWhen: { inputId: "mode", equals: "minimum" } }),
  ],
  formula: "Monthly interest = balance × APR ÷ 12; new balance = balance + interest − payment",
  explain: "Interest is added each month before the payment is applied. Only the amount above the interest reduces what you owe.",
  example: { title: "5,000 at 24% APR, paying 250 a month", steps: ["The first month's interest is 100.", "So 150 of the first payment reduces the balance.", "The principal share grows every month as interest falls."], result: "The balance clears in 26 months." },
  howTo: ["Copy the balance and purchase APR from your statement.", "Choose a fixed payment, a target number of months or the minimum-only view.", "Stop adding new charges in your plan, or the result will be too optimistic."],
  sections: [
    ["The cost of paying only the minimum", "A percentage-based minimum shrinks as the balance shrinks, which stretches repayment over years. Holding the first month's payment steady instead of letting it fall is one of the simplest ways to finish much sooner."],
    ["Several cards", "Run each card separately. Paying minimums on all of them and sending any extra to the highest APR, often called the avalanche method, usually costs the least interest. Paying the smallest balance first costs more but gives earlier wins."],
  ],
  faq: [["Does this include annual or late fees?", "No. Add them to the balance if they are already charged."], ["What about a 0% promotional rate?", "Enter 0% and a target equal to the promotional months to find the payment that clears it before the rate changes."]],
  related: ["loan-emi", "loan-comparison", "savings-goal", "compound-interest"],
  articles: [article("the-subscription-audit-find-and-cancel-everything-you-pay-for", "Audit recurring charges on your card")],
  references: [link("https://www.consumerfinance.gov/ask-cfpb/how-does-my-credit-card-company-calculate-the-amount-of-interest-i-owe-en-51/", "CFPB: how card interest is calculated")],
  disclaimer: "An estimate assuming a constant APR and no new purchases.",
});

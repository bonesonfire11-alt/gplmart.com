import { defineTool, link, rows, textField } from "./define";
import { countInput, currencyInput, moneyInput, percentInput } from "./shared";

export const loanComparisonCalculator = defineTool({
  id: "loan-comparison",
  category: "finance",
  title: "Loan Comparison Calculator",
  shortTitle: "Compare loans",
  description: "Compare up to four loan offers with different amounts, rates, terms and fees by monthly payment, total cost and fee-inclusive APR.",
  keywords: ["loan comparison calculator", "compare two loans", "compare loan offers with fees", "apr comparison calculator"],
  icon: "scale",
  inputs: [
    currencyInput(),
    rows("loans", "Loan offers", "Offer", [
      textField("name", "Lender or label"),
      moneyInput("amount", "Loan amount", "15000"),
      percentInput("ratePct", "Interest rate (%)", "7"),
      countInput("months", "Term in months", "60", undefined, { min: 1, max: 600 }),
      moneyInput("fee", "Upfront fees", "0"),
    ], [
      { name: "Offer A", amount: "15000", ratePct: "7", months: "60", fee: "0" },
      { name: "Offer B", amount: "15000", ratePct: "6", months: "60", fee: "750" },
    ], { minRows: 2, maxRows: 4 }),
  ],
  formula: "Total cost = monthly payment × months − amount + upfront fees",
  explain: "Each offer is amortized separately. The APR with fees is the rate at which the payments repay only the cash you actually receive after fees.",
  example: { title: "7% with no fee versus 6% with a 750 fee", steps: ["Offer A pays 297.02 a month and 2,821.07 in interest.", "Offer B pays 289.99 a month and 2,399.52 in interest.", "Adding the 750 fee, Offer B costs 3,149.52."], result: "Offer A is about 328 cheaper even though its rate is higher." },
  howTo: ["Enter each offer from its written terms.", "Include origination, processing and points as upfront fees.", "Read total cost and APR together; then check that the payment fits your budget."],
  sections: [
    ["A lower rate is not always cheaper", "Fees are paid whether you keep the loan for its full term or not. If you expect to repay or refinance early, a high-fee, low-rate offer looks even worse than the full-term figures here, because you never collect all the interest saving."],
    ["Comparing different terms", "A longer term lowers the payment and normally raises total interest. When terms differ, the lowest-payment offer and lowest-cost offer are often not the same one, so both are reported."],
  ],
  faq: [["Why is my lender's APR different?", "Disclosure rules decide which charges count. This estimate includes only the fees you enter."], ["Can I compare different amounts?", "Yes, but total cost naturally favors borrowing less. For a fair comparison, use the same amount where possible."]],
  related: ["loan-emi", "mortgage", "credit-card-payoff", "roi"],
  articles: [link("/blog/best-budgeting-apps-ranked", "Best budgeting apps, ranked")],
  references: [link("https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-loan-interest-rate-and-the-apr-en-733/", "CFPB: interest rate versus APR")],
  disclaimer: "Comparison estimate only. Read each loan agreement for variable rates, balloon payments and penalties.",
});

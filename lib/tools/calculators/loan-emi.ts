import { defineTool, link, select } from "./define";
import { countInput, currencyInput, moneyInput, percentInput } from "./shared";

export const loanEmiCalculator = defineTool({
  id: "loan-emi",
  category: "finance",
  title: "Loan and EMI Calculator",
  shortTitle: "Loan / EMI",
  description: "Calculate a monthly loan payment or EMI, total interest and a full amortization schedule, and test extra monthly or one-time prepayments.",
  keywords: ["loan emi calculator", "monthly loan payment calculator", "amortization schedule with prepayment", "personal loan calculator", "car loan emi"],
  icon: "dollar",
  popular: true,
  inputs: [
    currencyInput(),
    moneyInput("amount", "Loan amount", "20000"),
    percentInput("ratePct", "Annual interest rate (%)", "8"),
    moneyInput("term", "Loan term", "5", undefined, { step: 1 }),
    select("termUnit", "Term unit", [["years", "Years"], ["months", "Months"]]),
    moneyInput("extraMonthly", "Extra payment each month", "0"),
    moneyInput("lumpSum", "One-time prepayment", "0"),
    countInput("lumpMonth", "Month of one-time prepayment", "12", undefined, { min: 1 }),
    percentInput("feePct", "Processing fee (%)", "0", "Charged once on the loan amount."),
  ],
  formula: "EMI = P × r ÷ (1 − (1 + r)^−n)",
  explain: "P is the amount borrowed, r is the annual rate divided by 12 and n is the number of monthly payments. Each month interest is charged on the remaining balance and the rest of the payment reduces principal.",
  example: { title: "20,000 at 8% over 5 years", steps: ["r = 8% ÷ 12 = 0.6667% and n = 60.", "The formula gives a payment of 405.53.", "60 payments total about 24,331.67."], result: "Total interest is about 4,331.67 before any prepayment." },
  howTo: ["Enter the amount, rate and term from the loan offer.", "Add an extra monthly amount or a single lump sum to see months and interest saved.", "Download the monthly schedule to check it against a lender statement."],
  sections: [
    ["How prepayment saves interest", "Extra money goes directly against principal, so every later month is charged on a smaller balance. The calculator keeps your regular payment unchanged and shortens the term. Some lenders instead lower the payment, which saves less interest.", "Check for a prepayment or foreclosure charge first. A charge can cancel much of the saving on a short loan, and it is not deducted here."],
    ["Flat-rate offers are not the same", "This is a reducing-balance calculation. A flat-rate quote charges interest on the original amount for the whole term, so its true cost is much higher than the same percentage used here. Ask the lender which method applies."],
  ],
  faq: [["Is EMI different from a monthly loan payment?", "No. Equated monthly installment is the term common in India and other markets for the level monthly payment on an amortizing loan."], ["Why does my lender's figure differ by a small amount?", "Rounding, the first payment date, daily interest and added insurance or fees can all move an installment."]],
  related: ["mortgage", "loan-comparison", "credit-card-payoff", "simple-interest"],
  articles: [link("/blog/best-budgeting-apps-ranked", "Best budgeting apps, ranked")],
  references: [link("https://www.consumerfinance.gov/ask-cfpb/what-is-amortization-and-how-could-it-affect-my-auto-loan-en-845/", "CFPB: what amortization means")],
  disclaimer: "An estimate, not a loan offer. Confirm terms, fees and payoff figures with the lender.",
});

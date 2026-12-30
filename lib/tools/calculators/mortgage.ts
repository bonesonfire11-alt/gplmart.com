import { defineTool, link, select } from "./define";
import { currencyInput, moneyInput, percentInput } from "./shared";

export const mortgageCalculator = defineTool({
  id: "mortgage",
  category: "finance",
  title: "Mortgage Calculator",
  shortTitle: "Mortgage",
  description: "Estimate a monthly mortgage payment with property tax, insurance, PMI and HOA dues, compare 15, 20 and 30 year terms and test extra payments.",
  keywords: ["mortgage calculator", "mortgage calculator with pmi and taxes", "mortgage extra payment calculator", "house payment calculator"],
  icon: "receipt",
  popular: true,
  inputs: [
    currencyInput(),
    moneyInput("homePrice", "Home price", "400000"),
    percentInput("downPct", "Down payment (%)", "20"),
    percentInput("ratePct", "Interest rate (%)", "6.5"),
    select("years", "Loan term", [["30", "30 years"], ["25", "25 years"], ["20", "20 years"], ["15", "15 years"], ["10", "10 years"]]),
    percentInput("taxPct", "Property tax per year (% of price)", "1.1", "Use the local bill if you know it."),
    moneyInput("insuranceYearly", "Home insurance per year", "1800"),
    percentInput("pmiPct", "PMI per year (% of loan)", "0.5", "Applied only when the down payment is under 20%."),
    percentInput("pmiEndLtv", "PMI ends at balance (% of price)", "78"),
    moneyInput("hoaMonthly", "HOA or service charge per month", "0"),
    moneyInput("extraMonthly", "Extra principal per month", "0"),
  ],
  formula: "Monthly total = P × r ÷ (1 − (1 + r)^−n) + tax ÷ 12 + insurance ÷ 12 + PMI + HOA",
  explain: "Principal and interest follow the standard amortization formula with monthly compounding. Housing costs are added on top because they often make up a large part of the real payment.",
  example: { title: "400,000 home, 20% down, 6.5% for 30 years", steps: ["The loan is 320,000.", "Principal and interest are about 2,022.62.", "Tax of 1.1% adds 366.67 and insurance adds 150.", "No PMI applies with 20% down."], result: "The estimated monthly payment is about 2,539.28." },
  howTo: ["Enter the price and down payment, then the quoted rate and term.", "Replace the tax and insurance defaults with real figures for the property.", "Set PMI from your loan estimate if you put down less than 20%.", "Compare the term table before choosing a longer loan for its lower payment."],
  sections: [
    ["PMI and when it stops", "For many US conventional loans, private mortgage insurance ends automatically when the original payment schedule reaches 78% of the home's value, and borrowers can ask for removal earlier. Other countries and loan programs use different rules, so the threshold is editable.", "PMI end timing here follows the scheduled balance. Prepaying may let you request removal sooner, subject to lender conditions."],
    ["What is left out", "Closing costs, maintenance, utilities, flood insurance and future changes to taxes or adjustable rates are not included. Canadian fixed-rate mortgages usually compound semiannually, which this monthly calculation does not model."],
  ],
  faq: [["How much does a 15-year term save?", "At the same rate, the total interest is far lower but the monthly payment is higher. The comparison table shows both for your loan. Real 15-year rates are often lower still."], ["Does an extra payment change the required payment?", "No. It shortens the payoff. A lender recast is needed to lower the required amount."]],
  related: ["loan-emi", "loan-comparison", "savings-goal", "inflation"],
  articles: [link("/blog/best-budgeting-apps-ranked", "Best budgeting apps, ranked")],
  references: [link("https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/", "CFPB: removing private mortgage insurance")],
  disclaimer: "An estimate only. It is not a loan estimate, approval or advice.",
});

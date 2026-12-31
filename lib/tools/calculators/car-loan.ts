import { defineTool, link, select } from "./define";
import { autoMoneyInput } from "./auto-inputs";
import { editablePercent } from "./energy-inputs";
import { countInput, currencyInput, percentInput } from "./shared";

export const carLoanCalculator = defineTool({
  id: "car-loan",
  category: "automotive",
  title: "Car Loan Calculator",
  shortTitle: "Car loan",
  description: "Calculate a vehicle loan payment with down payment, trade-in equity or negative equity, sales tax, fees, amortization, term comparison and first-year equity.",
  keywords: ["car loan calculator", "auto loan calculator", "vehicle loan payment calculator", "car payment calculator with trade in", "auto loan amortization calculator"],
  icon: "car",
  popular: true,
  inputs: [
    currencyInput(),
    autoMoneyInput("vehiclePrice", "Vehicle price", "35000"),
    autoMoneyInput("downPayment", "Cash down payment", "4000"),
    autoMoneyInput("tradeInValue", "Trade-in value", "6000"),
    autoMoneyInput("tradeInOwed", "Amount still owed on trade-in", "7000", "Enter zero if the trade-in is owned outright. Amount owed above trade value is negative equity."),
    select("tradeCredit", "Trade-in sales-tax credit", [["yes", "Yes, reduce taxable price"], ["no", "No credit"]], "Tax rules vary. Select the treatment shown on the buyer's order."),
    percentInput("salesTaxPct", "Sales tax (%)", "6", "User-entered estimate. Local vehicle taxes and credits vary."),
    autoMoneyInput("fees", "Title, registration and dealer fees", "600"),
    select("rollFees", "Tax and fees", [["yes", "Finance them in the loan"], ["no", "Pay them upfront"]]),
    percentInput("aprPct", "Interest rate (APR %)", "6.5"),
    countInput("termMonths", "Loan term (months)", "60", undefined, { min: 1, max: 120 }),
    editablePercent("firstYearDepreciationPct", "First-year depreciation (%)", "20", "Editable estimate used for the 12-month equity check."),
  ],
  formula: "Amount financed = price − trade-in + payoff − down payment + financed tax and fees; payment = amortizing-loan payment",
  explain: "Trade-in value reduces the amount financed, while any loan still owed on the trade-in increases it. The sales-tax credit option controls whether trade-in value reduces the taxable vehicle price. Tax and fees can be financed or paid upfront.",
  example: { title: "35,000 vehicle with negative equity", steps: ["The 6,000 trade-in with 7,000 owed adds 1,000 of negative equity.", "With a trade-in tax credit, taxable price is 29,000 and the example tax is 1,740.", "Financing tax and 600 fees produces an amount financed of 34,340."], result: "At 6.5% APR for 60 months, the illustrated payment is about 672 and the first-year equity check is negative." },
  howTo: ["Enter vehicle price, cash down payment, trade-in value and any loan still owed on the trade.", "Choose the tax-credit treatment and whether tax and fees are financed.", "Enter APR and term from the lender quote.", "Review the term comparison, amortization schedule and 12-month equity estimate."],
  sections: [
    ["Why this is more than a generic loan calculator", "Vehicle loans often include trade-in equity, negative equity, dealer fees, registration and sales tax. Rolling those costs into financing raises the amount financed even when the monthly payment still looks affordable."],
    ["Negative equity can hide the real cost", "A trade-in payoff does not disappear when rolled into a new loan. It becomes additional principal, increases interest and can leave the borrower owing more than the depreciating vehicle is worth."],
  ],
  faq: [["Is this the lender's exact payment?", "It is an estimate. The lender's day-count, first-payment date, exact fees, taxes, add-ons and credit approval determine the final contract."], ["Why compare several terms?", "A longer term lowers the payment but usually increases total interest and extends the period when the loan balance can exceed the car's value."]],
  related: ["loan-emi", "car-lease", "car-depreciation", "car-ownership-cost"],
  references: [link("https://www.consumerfinance.gov/consumer-tools/auto-loans/", "CFPB auto loan resources"), link("https://www.federalreserve.gov/pubs/leasing/resource/different/rate.htm", "Federal Reserve: vehicle-loan APR disclosure versus lease rates")],
  disclaimer: "An estimate, not a loan offer or financial advice. Lender calculations, taxes, credit approval, add-ons and payoff quotes control the real transaction.",
});

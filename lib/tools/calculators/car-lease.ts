import { defineTool, link, select } from "./define";
import { autoMoneyInput } from "./auto-inputs";
import { countInput, currencyInput, moneyInput, percentInput } from "./shared";

export const carLeaseCalculator = defineTool({
  id: "car-lease",
  category: "automotive",
  title: "Car Lease Calculator",
  shortTitle: "Car lease",
  description: "Estimate a car lease payment from MSRP, negotiated price, residual, money factor, fees, down payment, term and configurable sales-tax treatment.",
  keywords: ["car lease calculator", "lease payment calculator", "auto lease calculator", "money factor calculator", "car lease cost calculator"],
  icon: "car",
  popular: true,
  inputs: [
    currencyInput(),
    autoMoneyInput("msrp", "MSRP", "40000"),
    autoMoneyInput("sellingPrice", "Negotiated selling price", "38000"),
    percentInput("residualPct", "Residual (% of MSRP)", "55", "Use the residual in the lease quote, not a generic estimate.", { max: 90 }),
    moneyInput("moneyFactor", "Money factor", "0.0025", "A money factor multiplied by 2,400 is a rough APR comparison.", { step: 0.0001 }),
    countInput("termMonths", "Lease term (months)", "36", undefined, { min: 1, max: 72 }),
    autoMoneyInput("downPayment", "Down payment or cap-cost reduction", "2000"),
    autoMoneyInput("acquisitionFee", "Acquisition fee", "695"),
    autoMoneyInput("dealerFees", "Dealer, documentation and registration fees", "495"),
    select("feesInLease", "Fees", [["yes", "Roll them into the lease"], ["no", "Pay them at signing"]]),
    percentInput("taxPct", "Sales or lease tax (%)", "7", "User-entered estimate. Lease tax treatment varies by jurisdiction."),
    select("taxMethod", "Tax method", [["monthly", "Tax each monthly payment"], ["upfront-payments", "Tax total payments upfront"], ["selling-price", "Tax selling price upfront"]]),
  ],
  formula: "Monthly depreciation = (adjusted cap cost − residual) ÷ term; rent charge = (adjusted cap cost + residual) × money factor",
  explain: "The base lease payment is depreciation plus rent charge. Adjusted capitalized cost starts with the negotiated price, adds financed fees and subtracts the down payment. Tax is then applied according to the simplified method selected.",
  example: { title: "38,000 selling price, 55% residual", steps: ["A 40,000 MSRP at 55% residual is 22,000.", "With 1,190 fees rolled in and 2,000 down, adjusted capitalized cost is 37,190.", "Depreciation is 421.94/month and rent at money factor 0.0025 is about 147.98/month."], result: "Before tax the illustrated payment is about 569.92; with 7% monthly tax it is about 609.81." },
  howTo: ["Use MSRP for the residual calculation and negotiated price for the selling-price input.", "Copy residual percentage, money factor and term from the lease worksheet.", "Enter fees and choose whether they are financed or due at signing.", "Choose the closest tax method and verify local rules before relying on the result."],
  sections: [
    ["Depreciation and rent charge are separate", "The depreciation part pays for expected value loss during the lease. The rent charge is the financing component, driven by money factor and the sum of capitalized cost plus residual."],
    ["A down payment is not the same as a good deal", "Cap-cost reduction lowers monthly payment, but it is money at risk if the vehicle is stolen or totaled early. Compare total lease cost and due-at-signing cash, not just the monthly number."],
  ],
  faq: [["What is the APR equivalent of a money factor?", "Multiply the money factor by 2,400 for a rough APR comparison. It is a conversion shortcut, not a lender disclosure."], ["Does this include mileage charges?", "No. Excess-mileage, wear, disposition, purchase-option and early-termination charges are contract-specific and not estimated here."]],
  related: ["car-loan", "car-depreciation", "car-ownership-cost", "loan-emi"],
  references: [link("https://www.federalreserve.gov/pubs/Leasing/resource/consider/ongoing_info6.htm", "Federal Reserve: lease rent charges and money factors"), link("https://www.consumerfinance.gov/consumer-tools/auto-loans/", "CFPB auto financing resources")],
  disclaimer: "A simplified lease estimate, not a lease offer or financial advice. Verify the full lease worksheet, tax treatment, mileage allowance and end-of-lease charges.",
});

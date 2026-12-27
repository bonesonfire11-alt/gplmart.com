import type { CalculatorDefinition } from "../types";
import { currencyInput, moneyInput, percentInput } from "./shared";

export const gstCalculator = {
  id: "gst",
  slug: "gst",
  category: "finance",
  title: "GST Calculator",
  shortTitle: "GST",
  h1: "GST Calculator",
  description:
    "Free GST calculator. Add or reverse GST and estimate output tax, input tax credit and net GST payable using editable inclusive or exclusive amounts.",
  keywords: ["gst calculator", "reverse gst calculator", "gst input tax credit calculator", "net gst payable calculator"],
  icon: "receipt",
  inputs: [
    {
      id: "mode",
      type: "select",
      label: "Amount type",
      defaultValue: "exclusive",
      help: "Choose whether entered sales and purchase amounts exclude GST or already include it.",
      options: [
        { value: "exclusive", label: "Amounts before GST" },
        { value: "inclusive", label: "GST-inclusive amounts" },
      ],
    },
    currencyInput(),
    moneyInput("salesAmount", "Sales amount", "5000", "Sales amount for the filing or planning scenario, before or including GST according to the selected mode."),
    percentInput("salesGstRatePct", "Sales GST rate", "10", "User-entered GST rate for the sale. Rates and exemptions vary by country and product."),
    moneyInput("purchaseAmount", "Eligible purchase amount", "1800", "Optional business purchase amount used to estimate input GST credit.", { required: false }),
    percentInput("purchaseGstRatePct", "Purchase GST rate", "10", "User-entered GST rate for eligible purchases. Leave blank to use the sales GST rate.", { required: false }),
  ],
  exampleValues: { mode: "exclusive", currency: "USD", salesAmount: "5000", salesGstRatePct: "10", purchaseAmount: "1800", purchaseGstRatePct: "10" },
  formula: "Output GST = sales base × rate; input credit = purchase base × rate; net payable = output GST − input credit",
  formulaExplanation:
    "In exclusive mode GST is added to the entered amount. In inclusive mode the base is recovered by dividing by one plus the rate. Net payable is output GST minus input credit, floored at zero in this simplified model, with any excess shown as credit carried forward.",
  workedExample: {
    title: "Example: $5,000 sales and $1,800 eligible purchases at 10%",
    steps: ["Output GST is $5,000 × 10% = $500.", "Input GST credit is $1,800 × 10% = $180.", "Net GST payable is $500 − $180 = $320.", "If input credit exceeded output tax, the excess is shown separately rather than as negative payable tax."],
    result: "Output GST is $500, input credit is $180, and simplified net payable is $320.",
  },
  content: [
    {
      heading: "GST is a value-added tax, not US-style sales tax",
      paragraphs: [
        "GST is generally charged through the supply chain, with registered businesses collecting output tax on sales and potentially claiming credits for tax paid on eligible business purchases. The net amount remitted is therefore not simply tax on sales.",
        "Countries using GST have different registration thresholds, rates, exempt categories, zero-rated supplies, reverse-charge rules and credit restrictions. This calculator does not determine which rules apply.",
      ],
    },
    {
      heading: "Input tax credit eligibility is not automatic",
      paragraphs: [
        "Some purchases are blocked, partially creditable, personal, exempt or missing valid documentation. Entering a purchase amount here only models the arithmetic of a credit; it does not prove the credit can be claimed.",
        "If purchases have mixed GST rates or some are not creditable, calculate eligible portions separately and enter only the amount and rate that represent the creditable portion.",
      ],
    },
    {
      heading: "Inclusive and exclusive amounts must not be mixed",
      paragraphs: [
        "A GST-inclusive receipt already contains tax, so dividing by one plus the rate is necessary to find the net amount. A GST-exclusive invoice starts before tax and multiplication is sufficient.",
        "The mode applies to both sales and purchase inputs for simplicity. If one document is inclusive and another exclusive, convert one side separately before using the net payable comparison.",
      ],
    },
  ],
  faq: [
    { question: "How do you calculate GST?", answer: "Multiply a GST-exclusive amount by the GST rate. For a GST-inclusive amount, divide by one plus the rate to recover the base, then subtract base from total to find GST." },
    { question: "What is input tax credit?", answer: "It is GST paid on eligible business purchases that a registered business may be able to offset against output GST, subject to local rules and documentation." },
    { question: "Does this calculator support every country's GST rules?", answer: "No. Rates, registration, exemptions, reverse-charge and credit rules vary. You must enter rates and amounts appropriate to the transaction." },
    { question: "Why is net payable floored at zero?", answer: "This simplified planning view separates excess input credit into a carried-forward amount instead of treating it as a negative payment. Actual refund or carry-forward treatment depends on local law." },
  ],
  relatedCalculators: ["vat", "sales-tax", "profit-margin", "product-pricing"],
  relatedArticles: [
    { href: "/blog/best-budgeting-apps-ranked", label: "Best Budgeting Apps in 2026", description: "Track business purchases and tax reserves with better financial visibility." },
    { href: "/blog/how-to-start-an-online-store-complete-guide", label: "Starting an Online Store in 2026", description: "Useful context for pricing and cross-border selling decisions." },
  ],
  disclaimer: "GST legislation, credit eligibility, filing periods, exemptions and cross-border treatment vary by country. This calculator performs simplified arithmetic only and is not tax or filing advice.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
} satisfies CalculatorDefinition;

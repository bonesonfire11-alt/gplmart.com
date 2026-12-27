import type { CalculatorDefinition } from "../types";
import { currencyInput, moneyInput, percentInput } from "./shared";

export const vatCalculator = {
  id: "vat",
  slug: "vat",
  category: "finance",
  title: "VAT Calculator",
  shortTitle: "VAT",
  h1: "VAT Calculator",
  description:
    "Free VAT calculator. Add VAT to a net price or reverse VAT from a gross price using editable rates, with net, gross and VAT share clearly separated.",
  keywords: ["vat calculator", "reverse vat calculator", "vat inclusive calculator", "net gross vat calculator"],
  icon: "receipt",
  popular: true,
  inputs: [
    {
      id: "mode",
      type: "select",
      label: "Amount type",
      defaultValue: "exclusive",
      help: "Choose whether the entered amount is net before VAT or gross including VAT.",
      options: [
        { value: "exclusive", label: "Net amount before VAT" },
        { value: "inclusive", label: "Gross amount including VAT" },
      ],
    },
    currencyInput(),
    moneyInput("amount", "Amount", "250", "Net or gross amount depending on the selected mode."),
    percentInput("vatRatePct", "VAT rate", "20", "User-entered VAT rate. Standard, reduced, zero and exempt treatment varies by country and product."),
  ],
  exampleValues: { mode: "exclusive", currency: "USD", amount: "250", vatRatePct: "20" },
  formula: "Exclusive: VAT = net × rate. Inclusive: net = gross ÷ (1 + rate)",
  formulaExplanation:
    "VAT is added to the net amount in exclusive mode. In inclusive mode, dividing gross by one plus the rate isolates the net amount; the difference between gross and net is VAT.",
  workedExample: {
    title: "Example: €250 net at 20% VAT",
    steps: ["Convert 20% to 0.20.", "VAT is €250 × 0.20 = €50.", "Gross price is €250 + €50 = €300.", "Reverse check: €300 ÷ 1.20 = €250 net."],
    result: "The VAT amount is €50 and the gross amount is €300 under the entered rate.",
  },
  content: [
    {
      heading: "VAT is charged through the supply chain",
      paragraphs: [
        "Unlike a simple retail sales tax, VAT is generally collected at multiple stages of production and distribution. Registered businesses may recover eligible input VAT, which means the consumer-facing price is only one part of the system.",
        "This calculator focuses on the arithmetic of a single net or gross amount. It does not calculate input VAT recovery, filing obligations or cross-border place-of-supply rules.",
      ],
    },
    {
      heading: "Rates are country and product-specific",
      paragraphs: [
        "Countries can apply a standard rate, reduced rates, zero rates and exemptions to different categories. Digital services, food, books, medical supplies, accommodation and cross-border sales can all receive different treatment.",
        "Enter the rate that applies to the relevant country and transaction. Do not assume that a neighboring country, marketplace checkout or invoice template uses the same rate.",
      ],
    },
    {
      heading: "Why VAT share of gross is lower than the VAT rate",
      paragraphs: [
        "A 20% VAT rate means VAT equals 20% of the net amount. Because the gross amount includes both net and VAT, that same VAT equals only 16.67% of the gross amount. This is why removing VAT by taking 20% of gross is wrong.",
        "The calculator displays VAT share of gross explicitly to make that difference visible when working backwards from receipts or consumer prices.",
      ],
    },
  ],
  faq: [
    { question: "How do you calculate VAT?", answer: "Multiply the net amount by the VAT rate. Add VAT to net for the gross amount." },
    { question: "How do you remove VAT from a gross price?", answer: "Divide the gross price by one plus the VAT rate. At 20%, divide by 1.20; the remainder above net is VAT." },
    { question: "Is VAT the same as sales tax?", answer: "No. VAT is generally charged at multiple stages with input recovery for registered businesses. Sales tax is usually charged once at retail, though exact systems vary." },
    { question: "Does this calculator choose the correct country rate?", answer: "No. VAT rates and product treatment vary. Enter the rate applicable to the transaction yourself or confirm it with an official source or adviser." },
  ],
  relatedCalculators: ["gst", "sales-tax", "discount", "profit-margin"],
  relatedArticles: [
    { href: "/blog/best-budgeting-apps-ranked", label: "Best Budgeting Apps in 2026", description: "Track gross and net spending more accurately across currencies and tax-inclusive prices." },
    { href: "/blog/how-to-start-an-online-store-complete-guide", label: "Starting an Online Store in 2026", description: "Relevant when pricing products for customers in VAT jurisdictions." },
  ],
  disclaimer: "VAT rates, exemptions, reduced categories, input recovery and cross-border rules vary. This calculator performs arithmetic only and is not tax advice.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
} satisfies CalculatorDefinition;

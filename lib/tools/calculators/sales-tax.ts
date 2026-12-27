import type { CalculatorDefinition } from "../types";
import { currencyInput, moneyInput, percentInput } from "./shared";

export const salesTaxCalculator = {
  id: "sales-tax",
  slug: "sales-tax",
  category: "finance",
  title: "Sales Tax Calculator",
  shortTitle: "Sales tax",
  h1: "Sales Tax Calculator",
  description:
    "Free sales tax calculator. Add tax to a pre-tax amount or reverse sales tax from a tax-inclusive total using your own combined state and local rate.",
  keywords: ["sales tax calculator", "reverse sales tax calculator", "tax inclusive price calculator", "state local sales tax calculator"],
  icon: "receipt",
  popular: true,
  inputs: [
    {
      id: "mode",
      type: "select",
      label: "Amount type",
      defaultValue: "exclusive",
      help: "Choose whether the entered amount excludes tax or already includes it.",
      options: [
        { value: "exclusive", label: "Amount before tax" },
        { value: "inclusive", label: "Tax-inclusive amount" },
      ],
    },
    currencyInput(),
    moneyInput("amount", "Amount", "120", "Pre-tax amount or tax-inclusive amount depending on the selected mode."),
    percentInput("taxRatePct", "Combined sales tax rate", "8.25", "User-entered combined state, county, city and district rate. The calculator does not choose a jurisdiction."),
  ],
  exampleValues: { mode: "exclusive", currency: "USD", amount: "120", taxRatePct: "8.25" },
  formula: "Tax-exclusive: tax = amount × rate. Tax-inclusive: pre-tax = amount ÷ (1 + rate)",
  formulaExplanation:
    "When tax is added on top, the calculation is a simple multiplication. When the total already includes tax, divide by one plus the tax rate to recover the pre-tax amount instead of applying the tax rate directly to the total.",
  workedExample: {
    title: "Example: $120 before tax at 8.25%",
    steps: ["Convert rate to decimal: 8.25 ÷ 100 = 0.0825.", "Tax is $120 × 0.0825 = $9.90.", "Total including tax is $120 + $9.90 = $129.90.", "Reverse check: $129.90 ÷ 1.0825 returns $120."],
    result: "The sales tax is $9.90 and the total is $129.90 under the entered combined rate.",
  },
  content: [
    {
      heading: "US sales tax is not one national rate",
      paragraphs: [
        "The United States does not have a single national sales tax. States, counties, cities and special districts can layer different rates, and product taxability can differ within the same checkout. Some jurisdictions tax shipping or digital goods differently.",
        "This calculator intentionally requires a user-entered combined rate. It does not infer location, determine nexus, identify sourcing rules or decide whether the item is taxable.",
      ],
    },
    {
      heading: "Why reverse tax is not total multiplied by rate",
      paragraphs: [
        "A common mistake is removing tax by multiplying the tax-inclusive total by the tax rate. That overstates tax because the total includes both the taxable base and the tax itself.",
        "The correct reverse calculation divides by one plus the rate. At 8.25%, tax is about 7.62% of the final tax-inclusive total, not 8.25% of that total.",
      ],
    },
    {
      heading: "Marketplace and ecommerce complications",
      paragraphs: [
        "Marketplace facilitator rules, remote-seller thresholds, exemption certificates, product tax codes and local sourcing can change the amount due. Businesses should confirm transaction-level treatment in their tax system or with a qualified adviser.",
        "For consumer planning, the calculator is most reliable when you already know the combined rate shown for the relevant address or receipt.",
      ],
    },
  ],
  faq: [
    { question: "How do you calculate sales tax?", answer: "Multiply the pre-tax amount by the tax rate. Add that tax to the pre-tax amount for the total." },
    { question: "How do you remove sales tax from a total?", answer: "Divide the tax-inclusive total by one plus the tax rate to get the pre-tax amount. The difference between total and pre-tax amount is the tax." },
    { question: "Does this calculator know my state or city rate?", answer: "No. Sales tax varies by state and local jurisdiction. Enter the combined rate for the relevant transaction yourself." },
    { question: "Are all products taxable at the same rate?", answer: "No. Product exemptions, reduced categories, shipping treatment, digital goods and local rules can vary. This calculator does not determine taxability." },
  ],
  relatedCalculators: ["vat", "gst", "discount", "profit-margin"],
  relatedArticles: [
    { href: "/blog/best-budgeting-apps-ranked", label: "Best Budgeting Apps in 2026", description: "Track tax-inclusive spending and recurring costs more accurately." },
    { href: "/blog/how-to-start-an-online-store-complete-guide", label: "Starting an Online Store in 2026", description: "Important context for ecommerce pricing and checkout planning." },
  ],
  disclaimer: "Sales tax rules vary by state and local jurisdiction, product, sourcing, exemption and marketplace responsibility. This is arithmetic only and is not tax advice.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
} satisfies CalculatorDefinition;

import type { CalculatorDefinition } from "../types";
import { countInput, currencyInput, moneyInput, percentInput } from "./shared";

export const discountCalculator = {
  id: "discount",
  slug: "discount",
  category: "ecommerce",
  title: "Discount Calculator",
  shortTitle: "Discount",
  h1: "Discount Calculator",
  description:
    "Free discount calculator. Calculate percentage or fixed discounts, sale price, total savings, quantity subtotal and optional tax-inclusive final total.",
  keywords: ["discount calculator", "percent off calculator", "sale price calculator", "fixed amount discount calculator"],
  icon: "percent",
  popular: true,
  inputs: [
    {
      id: "mode",
      type: "select",
      label: "Discount type",
      defaultValue: "percent",
      help: "Choose a percentage discount or a fixed amount off each unit.",
      options: [
        { value: "percent", label: "Percentage off" },
        { value: "fixed", label: "Fixed amount off" },
      ],
    },
    currencyInput(),
    moneyInput("originalPrice", "Original price per unit", "79.99", "Price before the discount."),
    percentInput("percentDiscountValue", "Discount percentage", "20", "Percentage off when percentage mode is selected.", {
      visibleWhen: { inputId: "mode", equals: "percent" },
    }),
    moneyInput("fixedDiscountValue", "Discount amount per unit", "15", "Fixed amount off each unit when fixed mode is selected.", {
      visibleWhen: { inputId: "mode", equals: "fixed" },
    }),
    countInput("quantity", "Quantity", "2", "Number of discounted units.", { step: 1 }),
    percentInput("taxRatePct", "Optional tax rate", "8.25", "Optional sales tax, VAT or GST rate applied after the discount. Leave blank if not needed.", { required: false }),
  ],
  exampleValues: { mode: "percent", currency: "USD", originalPrice: "79.99", percentDiscountValue: "20", fixedDiscountValue: "15", quantity: "2", taxRatePct: "8.25" },
  formula: "Sale price = original price − discount; total = sale price × quantity × (1 + optional tax rate)",
  formulaExplanation:
    "Percentage mode converts the entered percentage into a per-unit discount. Fixed mode treats the input as currency off each unit. Optional tax is calculated after the discount because many retail discounts reduce the taxable transaction amount, though jurisdiction-specific exceptions exist.",
  workedExample: {
    title: "Example: 20% off an $79.99 item, quantity two",
    steps: ["Discount per unit is $79.99 × 20% = $16.00 before rounding.", "Sale price per unit is $79.99 − $16.00 = $63.99.", "Subtotal for two units is $127.98.", "If an 8.25% tax rate is entered, estimated tax is calculated on the discounted subtotal."],
    result: "The result separates savings, discounted subtotal, tax and final total so each layer is transparent.",
  },
  content: [
    {
      heading: "Percentage off vs fixed amount off",
      paragraphs: [
        "A fixed discount saves the same currency amount on every unit. A percentage discount scales with the original price. At low prices a fixed coupon may be more generous; at high prices a percentage discount usually produces a larger reduction.",
        "The effective discount output translates either structure back into a percentage of the original unit price. That makes it easier to compare unlike promotions such as $10 off and 15% off.",
      ],
    },
    {
      heading: "Discounts and tax are jurisdiction-specific",
      paragraphs: [
        "Many seller discounts reduce the taxable price, but manufacturer coupons, third-party vouchers, rebates and special local rules can be treated differently. The optional tax input is a simple post-discount estimate, not a determination of tax law.",
        "If no tax rate is entered, the final total field is hidden and the calculator reports the discounted subtotal. That avoids implying a tax treatment the user did not ask for.",
      ],
    },
    {
      heading: "Use the comparison table before promoting a sale",
      paragraphs: [
        "The table compares nearby percentage discounts for the same original price and quantity. It is useful when deciding whether a promotion meaningfully changes the customer price without unnecessarily giving away margin.",
        "A bigger discount is not automatically better marketing. It can reset price expectations, attract one-time buyers, or erase contribution margin. Pair the customer-facing math with a margin or product-pricing calculation before committing to a promotion.",
      ],
    },
  ],
  faq: [
    { question: "How do you calculate a percentage discount?", answer: "Multiply the original price by the percentage divided by 100 to find savings, then subtract savings from the original price." },
    { question: "Is tax calculated before or after a discount?", answer: "This calculator applies optional tax after the discount. Actual treatment can vary by jurisdiction and by whether the discount is a seller discount, manufacturer coupon or rebate." },
    { question: "Can a discount exceed 100%?", answer: "No. Percentage mode accepts up to 100%, fixed mode cannot exceed the original price, and the calculator does not produce negative sale prices." },
    { question: "Why compare effective discount instead of coupon type?", answer: "Effective discount converts both fixed and percentage promotions into the same measurement, making offers easier to compare." },
  ],
  relatedCalculators: ["percentage", "sales-tax", "product-pricing", "profit-margin"],
  relatedArticles: [
    { href: "/blog/boxing-day-ecommerce-tech-trends", label: "Boxing Day Tech Sales Exposed", description: "A practical look at how sale framing differs from the real price reduction." },
    { href: "/blog/how-to-start-an-online-store-complete-guide", label: "Starting an Online Store in 2026", description: "Use promotions deliberately rather than letting discounts erase margin." },
  ],
  references: [
    { href: "https://openstax.org/books/contemporary-mathematics/pages/6-2-discounts-markups-and-sales-tax", label: "OpenStax Contemporary Mathematics: discounts, markups and sales tax" },
  ],
  disclaimer: "Tax treatment of coupons, vouchers and discounts varies. This calculator performs arithmetic only and does not determine the correct tax base for a transaction.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
} satisfies CalculatorDefinition;

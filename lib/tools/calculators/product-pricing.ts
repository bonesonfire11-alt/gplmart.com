import type { CalculatorDefinition } from "../types";
import { currencyInput, moneyInput, percentInput } from "./shared";

export const productPricingCalculator = {
  id: "product-pricing",
  slug: "product-pricing",
  category: "ecommerce",
  title: "Product Pricing Calculator",
  shortTitle: "Product pricing",
  h1: "Product Pricing Calculator",
  description:
    "Free product pricing calculator. Reverse-calculate the selling price needed for a target margin or markup after product, shipping, payment and fixed fee costs.",
  keywords: ["product pricing calculator", "price my product calculator", "selling price calculator", "target margin pricing"],
  icon: "target",
  popular: true,
  inputs: [
    {
      id: "mode",
      type: "select",
      label: "Pricing target",
      defaultValue: "target-margin",
      help: "Margin divides profit by selling price. Markup divides profit by cost; the calculator keeps them distinct.",
      options: [
        { value: "target-margin", label: "Target profit margin" },
        { value: "target-markup", label: "Target markup" },
      ],
    },
    currencyInput(),
    moneyInput("productCost", "Product cost", "18", "Manufacturing, wholesale or supplier cost per unit."),
    moneyInput("shippingCost", "Inbound or fulfillment shipping", "4.25", "Shipping or handling cost per unit that is not charged back to the customer."),
    moneyInput("otherCost", "Other direct cost", "1.50", "Packaging, inserts, pick-pack labor or another direct per-unit cost."),
    percentInput("targetPct", "Target percentage", "35", "Interpreted as margin or markup according to the selected mode. Must leave room for the payment fee rate."),
    percentInput("paymentFeePct", "Payment fee percentage", "2.9", "Editable percentage payment cost applied to the final selling price."),
    moneyInput("paymentFixedFee", "Fixed payment fee", "0.30", "Editable fixed transaction cost per sale."),
    moneyInput("competitorPrice", "Competitor price", "49.99", "Optional market reference used only to compare your required price.", { required: false }),
  ],
  exampleValues: { mode: "target-margin", currency: "USD", productCost: "18", shippingCost: "4.25", otherCost: "1.50", targetPct: "35", paymentFeePct: "2.9", paymentFixedFee: "0.30", competitorPrice: "49.99" },
  formula: "Margin mode: price = (landed cost + fixed fee) ÷ (1 − payment fee rate − target margin)",
  formulaExplanation:
    "Because percentage payment fees scale with the final price, simply adding a margin to cost underprices the product. The denominator reserves room for both the payment fee and the target margin. Markup mode instead preserves the selected profit relative to landed cost.",
  workedExample: {
    title: "Example: $23.75 landed cost, 35% target margin and 2.9% plus $0.30 processing",
    steps: [
      "Landed cost is $18 + $4.25 + $1.50 = $23.75.",
      "The denominator is 1 − 0.029 − 0.35 = 0.621.",
      "Required price is ($23.75 + $0.30) ÷ 0.621 = about $38.73.",
      "The result checks profit after the fee and compares the required price with any competitor reference entered.",
    ],
    result: "The required price is the price that preserves the target after fees; it is not automatically the correct market price.",
  },
  content: [
    {
      heading: "Why reverse pricing beats guessing",
      paragraphs: [
        "Many sellers start with a convenient retail price and discover too late that fees and fulfillment consume the margin. Reverse pricing starts with the economic outcome you need, then solves for the price required to achieve it. That makes cost increases and payment fees visible before launch.",
        "The calculation is a floor, not a market valuation. Customers do not owe you a target margin. Compare the required price with competitor prices, differentiation, conversion rate and demand before deciding whether the product is viable.",
      ],
    },
    {
      heading: "Margin mode and markup mode are not interchangeable",
      paragraphs: [
        "Target margin expresses profit as a share of the final selling price. Target markup expresses profit as a share of cost. Because payment fees are taken from the selling price, the two modes solve different equations and produce different prices for the same numeric target.",
        "If your accountant or business plan specifies a 30% margin, use margin mode. If your team uses a cost-plus rule such as cost plus 50%, use markup mode and inspect the resulting margin before committing.",
      ],
    },
    {
      heading: "What the calculator leaves out",
      paragraphs: [
        "Advertising, marketplace commissions, discounts, returns, taxes and overhead are not automatically included. You can fold predictable per-unit amounts into other direct cost, but percentage-based marketplace fees need a separate marketplace calculation because they may apply to shipping or use different rules.",
        "When the target plus payment fee approaches 100%, no finite price can satisfy the target in margin mode. The calculator rejects that impossible combination instead of returning an explosive price or infinite result.",
      ],
    },
  ],
  faq: [
    {
      question: "How do I calculate a selling price from cost and margin?",
      answer: "Add direct costs, then divide cost plus fixed fees by one minus the payment-fee rate minus the target margin rate. This reverse calculation reserves room for percentage fees charged on the final price.",
    },
    {
      question: "Should I use margin or markup for pricing?",
      answer: "Use margin when the target is a share of selling price, which is common in financial reporting. Use markup only when your pricing process is explicitly cost-plus. The calculator shows both resulting metrics to prevent confusion.",
    },
    {
      question: "Does a required price mean customers will pay it?",
      answer: "No. It only means the price meets your arithmetic assumptions. Demand, differentiation, trust, competition and conversion rate determine whether the market accepts it.",
    },
    {
      question: "Why does the fixed payment fee increase the required price?",
      answer: "The fixed fee is paid on every order regardless of order size. If it is not included in the solved price, it comes directly out of profit.",
    },
  ],
  relatedCalculators: ["markup", "profit-margin", "payment-processing-fee", "marketplace-fee"],
  relatedArticles: [
    { href: "/blog/how-to-start-an-online-store-complete-guide", label: "Starting an Online Store in 2026", description: "Use pricing, platform and demand checks together when planning a catalog." },
    { href: "/blog/shopify-review-honest-assessment", label: "Shopify Review 2026", description: "Understand recurring platform costs before choosing product prices." },
  ],
  references: [
    { href: "https://openstax.org/books/principles-marketing/pages/12-4-pricing-strategies-for-new-products", label: "OpenStax Principles of Marketing: pricing strategies" },
  ],
  disclaimer: "Pricing is a market decision as well as a calculation. This tool does not account for demand elasticity, taxes, regulation, psychology, or competitor response.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
} satisfies CalculatorDefinition;

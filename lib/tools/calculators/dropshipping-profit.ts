import type { CalculatorDefinition } from "../types";
import { currencyInput, moneyInput, percentInput } from "./shared";

export const dropshippingProfitCalculator = {
  id: "dropshipping-profit",
  slug: "dropshipping-profit",
  category: "ecommerce",
  title: "Dropshipping Profit Calculator",
  shortTitle: "Dropshipping profit",
  h1: "Dropshipping Profit Calculator",
  description:
    "Free dropshipping profit calculator. Estimate expected profit per order after supplier cost, shipping, payment fees, refunds, returns and advertising cost.",
  keywords: ["dropshipping profit calculator", "dropshipping margin calculator", "dropshipping product profitability", "dropshipping roi calculator"],
  icon: "trending-up",
  popular: true,
  inputs: [
    currencyInput(),
    moneyInput("sellingPrice", "Selling price", "39.99", "Product price before shipping charged to the customer."),
    moneyInput("shippingCharged", "Shipping charged", "4.99", "Shipping revenue collected from the customer. Enter zero for free shipping."),
    moneyInput("productCost", "Supplier product cost", "13.50", "Amount paid to the supplier for the product."),
    moneyInput("supplierShipping", "Supplier shipping cost", "5.75", "Shipping charged by the supplier or fulfillment partner."),
    percentInput("paymentFeePct", "Payment fee percentage", "2.9", "Editable payment processing percentage."),
    moneyInput("paymentFixedFee", "Fixed payment fee", "0.30", "Editable fixed payment processing fee."),
    moneyInput("adCostPerOrder", "Ad cost per order", "12", "Advertising spend divided by attributed orders."),
    percentInput("returnRatePct", "Refund or return rate", "8", "Percentage of orders expected to refund or return. It reduces retained revenue in this expected-value model."),
    moneyInput("returnCostPerOrder", "Extra cost per returned order", "7", "Handling, support, restocking or unrecovered shipping cost for each returned order."),
  ],
  exampleValues: { currency: "USD", sellingPrice: "39.99", shippingCharged: "4.99", productCost: "13.50", supplierShipping: "5.75", paymentFeePct: "2.9", paymentFixedFee: "0.30", adCostPerOrder: "12", returnRatePct: "8", returnCostPerOrder: "7" },
  formula: "Expected profit = retained revenue − supplier cost − supplier shipping − payment fees − expected return cost − ad cost",
  formulaExplanation:
    "Retained revenue is gross order revenue multiplied by one minus the return rate. The calculation then subtracts supplier, payment, expected return and acquisition costs. This is an expected-value planning model rather than a prediction of any individual order.",
  workedExample: {
    title: "Example: $39.99 product with paid shipping and an 8% return rate",
    steps: [
      "Customer revenue is $39.99 + $4.99 = $44.98.",
      "Expected retained revenue is $44.98 × 92% = $41.38 before rounding.",
      "Payment cost is calculated on the full customer payment because processors usually charge when the order occurs.",
      "Supplier cost, payment cost, expected return cost and ad cost are subtracted to produce expected profit per order.",
    ],
    result: "The output shows whether the product can survive paid acquisition and what acquisition cost would break even.",
  },
  content: [
    {
      heading: "Why dropshipping margins are fragile",
      paragraphs: [
        "Dropshipping often looks profitable when only the supplier price is considered. In practice, paid traffic, refunds, supplier shipping and fixed payment fees can consume most of the apparent spread. A product with a 50% markup can still lose money if acquisition cost rises by a few dollars.",
        "This calculator therefore includes ad cost per order and a refund-rate adjustment. Those inputs are uncomfortable but necessary: a product that only works with free traffic or zero returns is much riskier than the headline margin suggests.",
      ],
    },
    {
      heading: "How the refund model works",
      paragraphs: [
        "The return-rate input reduces retained revenue by the expected share of refunded orders. The model treats supplier product cost, outbound shipping and payment fees as unrecovered, then adds the separate return-cost input for handling or support. If your supplier refunds product cost or the item can be resold, lower the return-cost input to reflect that recovery.",
        "A simple average cannot capture every policy. Some marketplaces refund payment fees, some do not; some suppliers accept returns, others only replace damaged goods. Use the model for directional testing and check edge cases in your actual supplier agreement.",
      ],
    },
    {
      heading: "Using break-even ad cost correctly",
      paragraphs: [
        "Maximum break-even ad cost is the pre-ad profit available to acquire one order. If the number is $8 and your realistic cost per purchase is $12, scaling ads will scale losses. Improving conversion rate, average order value, supplier cost or retention can expand that ceiling.",
        "Do not confuse this ceiling with a target. A sustainable business usually needs profit after acquisition, not merely zero profit before fixed overhead. Include a safety margin for creative testing, learning phases and fluctuating auction costs.",
      ],
    },
  ],
  faq: [
    {
      question: "Is dropshipping profit calculated from product price alone?",
      answer: "No. A realistic estimate should include shipping charged and paid, supplier cost, payment processing, expected refunds and acquisition cost. Product price minus supplier cost is only gross spread, not profit.",
    },
    {
      question: "Why does the return rate reduce revenue?",
      answer: "The calculator uses an expected-value simplification. If 8% of orders are refunded, only 92% of gross revenue is retained on average. The separate return-cost input captures extra handling or unrecovered expenses.",
    },
    {
      question: "Is return on ad cost the same as ROAS?",
      answer: "No. Return on ad cost here divides expected profit by ad cost. ROAS divides attributed revenue by advertising spend and ignores product, fulfillment and refund costs.",
    },
    {
      question: "Can this predict whether a product will scale?",
      answer: "No. It tests the arithmetic of your assumptions. Scaling depends on conversion rate, creative fatigue, inventory, supplier reliability, delivery times, competition and customer support quality.",
    },
  ],
  relatedCalculators: ["shopify-profit", "product-pricing", "break-even-roas", "profit-margin"],
  relatedArticles: [
    { href: "/blog/how-to-start-an-online-store-complete-guide", label: "Starting an Online Store in 2026", description: "Evaluate product economics before choosing suppliers and channels." },
    { href: "/blog/boxing-day-ecommerce-tech-trends", label: "Boxing Day Tech Sales Exposed", description: "A useful look at how discounts can change the real economics of ecommerce promotions." },
  ],
  references: [{ href: "https://stripe.com/pricing/local-payment-methods", label: "Stripe payment-method pricing details" }],
  disclaimer: "Dropshipping outcomes depend on supplier agreements, shipping times, refund policies, payment-processor rules and advertising performance. This is a planning model, not income or business advice.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
  rateVerification: {
    verifiedAt: "2026-12-28",
    summary: "The 2.9% plus $0.30 payment default is a published US domestic online-card example checked against Stripe pricing. Supplier, shipping, return, advertising and processor assumptions remain editable planning inputs rather than market benchmarks.",
  },
} satisfies CalculatorDefinition;

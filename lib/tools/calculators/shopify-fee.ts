import type { CalculatorDefinition } from "../types";
import { countInput, currencyInput, moneyInput, percentInput } from "./shared";

export const shopifyFeeCalculator = {
  id: "shopify-fee",
  slug: "shopify-fee",
  category: "ecommerce",
  title: "Shopify Fee Calculator",
  shortTitle: "Shopify fees",
  h1: "Shopify Fee Calculator",
  description:
    "Free Shopify fee calculator. Estimate card processing, third-party transaction fees, effective fee rate, monthly platform cost and payout with editable plan assumptions.",
  keywords: ["shopify fee calculator", "shopify transaction fee calculator", "shopify payments fees", "shopify plan fees"],
  icon: "receipt",
  popular: true,
  inputs: [
    currencyInput(),
    moneyInput("orderAmount", "Order amount", "85", "The customer payment used for percentage-fee calculations, before other business costs."),
    countInput("ordersPerMonth", "Orders per month", "120", "Monthly volume used to spread the plan cost across orders."),
    percentInput("cardRatePct", "Card processing percentage", "2.9", "Editable online standard-card percentage. Premium, international and in-person cards can differ."),
    moneyInput("cardFixedFee", "Fixed card fee", "0.30", "Editable fixed fee charged per transaction."),
    percentInput("thirdPartyFeePct", "Third-party transaction fee", "0", "Enter zero when Shopify Payments processes the order and no third-party fee applies."),
    moneyInput("monthlyPlanCost", "Monthly plan cost", "39", "Editable monthly subscription cost before tax or annual-billing discounts."),
  ],
  exampleValues: { currency: "USD", orderAmount: "85", ordersPerMonth: "120", cardRatePct: "2.9", cardFixedFee: "0.30", thirdPartyFeePct: "0", monthlyPlanCost: "39" },
  formula: "Cost per order = order × card rate + fixed card fee + order × third-party rate + monthly plan ÷ orders",
  formulaExplanation:
    "The calculator separates payment processing, third-party transaction fees and subscription cost. Dividing total per-order cost by order amount produces an effective rate, which is usually higher for small orders because fixed fees weigh more heavily.",
  workedExample: {
    title: "Example: $85 order, 2.9% plus $0.30 card processing",
    steps: [
      "Percentage card cost is $85 × 2.9% = $2.465.",
      "Add the fixed fee: $2.465 + $0.30 = $2.765.",
      "With no third-party fee and a $39 plan spread over 120 orders, plan cost is $0.325 per order.",
      "The estimated Shopify cost is about $3.09 per order before product, shipping or other business costs.",
    ],
    result: "The effective fee rate is higher than 2.9% because the fixed transaction fee and monthly subscription are included.",
  },
  content: [
    {
      heading: "What this Shopify fee calculation includes",
      paragraphs: [
        "This tool combines three cost layers merchants often mix together: card processing, any applicable third-party transaction fee and the monthly plan subscription. That makes the effective cost per order more useful than looking only at the headline card percentage.",
        "It deliberately excludes product cost, shipping labels, apps, chargebacks, refunds, taxes and currency conversion because those are not universal platform fees. Use the Shopify profit calculator when you want the broader economics of an order.",
      ],
    },
    {
      heading: "Published rates are editable assumptions",
      paragraphs: [
        "The comparison table uses published US monthly-plan examples verified on December 28, 2026: Basic at 2.9% plus $0.30 with a $39 monthly plan, Grow at 2.7% plus $0.30 with a $105 monthly plan, and Advanced at 2.5% plus $0.30 with a $399 monthly plan. The table uses 2%, 1% and 0.6% third-party transaction fees only when you enter a non-zero third-party rate in the calculator.",
        "These examples are not universal rates. Annual billing can lower subscription cost, premium and international cards can cost more, rates vary by market, and Shopify can change pricing. Always edit the inputs to match your store's country, plan, payment methods and billing term.",
      ],
    },
    {
      heading: "Why fixed fees matter more on small orders",
      paragraphs: [
        "A $0.30 fixed fee is only 0.3% of a $100 order, but it is 3% of a $10 order before the percentage fee is added. Stores with low average order values should therefore evaluate effective rates rather than headline percentages.",
        "The monthly plan cost has the opposite volume effect. At low order volume it is a large cost per order; as volume rises it becomes less important per transaction. The comparison table applies your order amount and volume so the tradeoff is visible.",
      ],
    },
  ],
  faq: [
    {
      question: "Are the shown Shopify rates guaranteed to be current?",
      answer: "No. They are published US examples verified on December 28, 2026 and can vary by market, card type, payment method, billing term or subsequent pricing changes. Edit the inputs using your own Shopify admin rates.",
    },
    {
      question: "When should third-party transaction fee be zero?",
      answer: "Enter zero when the relevant orders are processed through Shopify Payments and no third-party transaction fee applies. Some payment methods, store setups and order types can differ, so confirm inside Shopify billing documentation or your admin.",
    },
    {
      question: "Does this include premium or international card rates?",
      answer: "Only if you edit the card percentage to include them. The default is a standard online-card planning assumption, not a premium-card or cross-border rate.",
    },
    {
      question: "Is net payout the same as profit?",
      answer: "No. Net payout subtracts only the entered Shopify platform and payment costs. Product, fulfillment, advertising, tax, refund and operating costs are not included.",
    },
  ],
  relatedCalculators: ["shopify-profit", "payment-processing-fee", "marketplace-fee", "profit-margin"],
  relatedArticles: [
    { href: "/blog/shopify-review-honest-assessment", label: "Shopify Review 2026", description: "A hands-on look at Shopify's cost structure and when the platform makes sense." },
    { href: "/blog/how-to-start-an-online-store-complete-guide", label: "Starting an Online Store in 2026", description: "Use realistic platform costs when planning a new store." },
  ],
  references: [
    { href: "https://www.shopify.com/pricing", label: "Shopify pricing page" },
    { href: "https://help.shopify.com/en/manual/intro-to-shopify/pricing-plans/pricing-overview", label: "Shopify plan fees and billing" },
    { href: "https://help.shopify.com/en/manual/your-account/manage-billing/billing-charges/types-of-charges/third-party-charges/third-party-transaction-fees", label: "Shopify third-party transaction fees" },
  ],
  disclaimer: "Shopify rates vary by merchant location, plan, payment method, billing term and card mix. This calculator is a transparent planning model, not a quote or settlement statement.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
  rateVerification: {
    verifiedAt: "2026-12-28",
    summary: "Published US Shopify pricing examples checked against Shopify pricing and help documentation: Basic/Grow/Advanced monthly plan examples and standard online card rates; annual billing, premium cards, international cards and market-specific rates can differ.",
  },
} satisfies CalculatorDefinition;

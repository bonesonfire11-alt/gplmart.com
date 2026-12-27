import type { CalculatorDefinition } from "../types";
import { countInput, currencyInput, moneyInput, percentInput } from "./shared";

export const shopifyProfitCalculator = {
  id: "shopify-profit",
  slug: "shopify-profit",
  category: "ecommerce",
  title: "Shopify Profit Calculator",
  shortTitle: "Shopify profit",
  h1: "Shopify Profit Calculator",
  description:
    "Free Shopify profit calculator. Estimate profit per order, monthly net profit, margin and break-even orders using editable product, shipping, payment, app and ad costs.",
  keywords: ["shopify profit calculator", "shopify profit margin calculator", "shopify store profit calculator", "shopify net profit"],
  icon: "shopping-cart",
  popular: true,
  inputs: [
    currencyInput(),
    moneyInput("orderValue", "Average order value", "85", "Product total before shipping charges, taxes and discounts. Use a consistent definition across scenarios."),
    countInput("ordersPerMonth", "Orders per month", "120", "Expected or actual monthly order count.", { step: 1 }),
    moneyInput("productCost", "Product cost per order", "34", "Cost of goods for an average order."),
    moneyInput("shippingCharged", "Shipping charged to customer", "6", "Shipping revenue collected from the customer. Enter zero for free shipping."),
    moneyInput("shippingCost", "Shipping cost per order", "8.5", "Your postage or fulfillment shipping cost."),
    moneyInput("packagingCost", "Packaging cost per order", "1.25", "Boxes, mailers, inserts and packing materials."),
    percentInput("paymentFeePct", "Payment fee percentage", "2.9", "Editable payment processing percentage. Premium or international cards can cost more."),
    moneyInput("paymentFixedFee", "Fixed payment fee per order", "0.30", "Editable fixed authorization or transaction fee."),
    moneyInput("shopifyPlanCost", "Shopify plan cost per month", "39", "Editable monthly subscription cost before tax."),
    moneyInput("appCosts", "App costs per month", "45", "Recurring Shopify app and automation-tool subscriptions."),
    moneyInput("adCostPerOrder", "Ad cost per order", "11", "Total advertising spend divided by attributed orders."),
  ],
  exampleValues: { currency: "USD", orderValue: "85", ordersPerMonth: "120", productCost: "34", shippingCharged: "6", shippingCost: "8.5", packagingCost: "1.25", paymentFeePct: "2.9", paymentFixedFee: "0.30", shopifyPlanCost: "39", appCosts: "45", adCostPerOrder: "11" },
  formula: "Monthly profit = (Order revenue + shipping charged − product − shipping − packaging − payment fees − ad cost) × orders − plan − apps",
  formulaExplanation:
    "The calculator first estimates per-order contribution after direct costs, then multiplies it by monthly orders and subtracts fixed monthly platform and app costs. Profit margin is monthly profit divided by monthly revenue, so it is not markup.",
  workedExample: {
    title: "Example: $85 orders with $6 shipping charged and 120 monthly orders",
    steps: [
      "Customer revenue per order is $85 + $6 = $91.",
      "Payment cost is $91 × 2.9% + $0.30 = $2.94 before rounding.",
      "Direct cost is $34 product + $8.50 shipping + $1.25 packaging + $11 ads + $2.94 payment cost.",
      "Per-order profit is multiplied by 120 orders, then $39 plan cost and $45 app cost are subtracted.",
    ],
    result: "The result separates revenue, profit per order, monthly net profit and the order volume needed to cover fixed platform costs.",
  },
  content: [
    {
      heading: "Why Shopify profit is different from sales revenue",
      paragraphs: [
        "A store can show healthy gross merchandise sales while keeping very little money. Product cost, shipping labels, packaging, payment processing, advertising and recurring apps all consume the order before profit remains. This calculator keeps those layers visible instead of treating Shopify revenue as profit.",
        "The monthly profit figure is only as reliable as the cost definitions behind it. If you include advertising but exclude returns, the result is not comparable with a scenario that includes returns. Build scenarios deliberately and label what each one includes.",
      ],
    },
    {
      heading: "Use editable Shopify assumptions",
      paragraphs: [
        "Shopify plan prices, card rates, premium-card treatment, international fees and third-party transaction fees vary by plan, country, payment method and billing term. The defaults are planning examples, not universal facts. Check your Shopify admin and edit every rate before making pricing or platform decisions.",
        "For a more faithful model, use an average order value from the same period as your order count, and divide monthly advertising spend by attributed orders to estimate ad cost per order. Include apps only once in the fixed monthly fields rather than spreading them manually into product cost.",
      ],
    },
    {
      heading: "Interpreting break-even orders",
      paragraphs: [
        "Break-even orders in this result cover only the entered fixed Shopify plan and app costs. They do not include owner salary, rent, taxes, inventory-carrying cost or customer-service labor. If those costs matter, add a conservative allowance to the fixed monthly inputs or use the general break-even calculator.",
        "If per-order profit is negative, increasing sales volume makes the loss larger. In that situation the correct response is usually to change price, product cost, shipping policy or acquisition cost before trying to scale the store.",
      ],
    },
  ],
  faq: [
    {
      question: "Does this calculator use official Shopify fees automatically?",
      answer: "No. Fees are editable because they vary by plan, market, payment method and billing terms. Enter the rates shown in your Shopify admin or current pricing page.",
    },
    {
      question: "Is monthly net profit the same as gross margin?",
      answer: "No. Gross margin normally subtracts direct product cost from product revenue. This result also includes shipping, packaging, payment fees, ads, plan cost and apps, so it is a broader planning estimate.",
    },
    {
      question: "Should taxes be included in order value?",
      answer: "Normally use the revenue your business earns, not tax collected for a government. Sales tax, VAT or GST treatment can vary by jurisdiction, so keep tax out of the order value unless you are deliberately modeling a tax-inclusive retail price.",
    },
    {
      question: "Why is profit per order different from monthly profit?",
      answer: "Profit per order is calculated before fixed monthly plan and app costs. Monthly profit subtracts those fixed costs after multiplying the per-order result by order volume.",
    },
  ],
  relatedCalculators: ["shopify-fee", "dropshipping-profit", "product-pricing", "profit-margin"],
  relatedArticles: [
    { href: "/blog/shopify-review-honest-assessment", label: "Shopify Review 2026", description: "Assess platform strengths and recurring costs before modeling store profit." },
    { href: "/blog/how-to-start-an-online-store-complete-guide", label: "Starting an Online Store in 2026", description: "A practical launch guide covering products, platform choices and store economics." },
  ],
  references: [
    { href: "https://www.shopify.com/pricing", label: "Shopify pricing" },
    { href: "https://help.shopify.com/en/manual/payments/shopify-payments/transactions/credit-card-rates", label: "Shopify Payments card-rate documentation" },
  ],
  disclaimer: "Planning estimate only. Shopify billing, payment processing, tax, refund, shipping and app costs vary by merchant and jurisdiction. Confirm live rates in your own admin before acting.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
  rateVerification: {
    verifiedAt: "2026-12-28",
    summary: "The $39 monthly plan and 2.9% plus $0.30 online standard-card defaults are US Basic monthly-billing examples checked against Shopify pricing and Shopify Payments documentation. Premium, international, in-person, annual-billing and market-specific rates can differ.",
  },
} satisfies CalculatorDefinition;

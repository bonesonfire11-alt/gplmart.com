import type { CalculatorDefinition } from "../types";
import { currencyInput, moneyInput, percentInput } from "./shared";

export const customerLifetimeValueCalculator = {
  id: "customer-lifetime-value",
  slug: "customer-lifetime-value",
  category: "marketing",
  title: "Customer Lifetime Value Calculator",
  shortTitle: "Customer LTV",
  h1: "Customer Lifetime Value Calculator",
  description:
    "Free customer lifetime value calculator. Estimate revenue CLV, gross-profit CLV, service cost, LTV:CAC ratio and maximum target CAC using transparent assumptions.",
  keywords: ["customer lifetime value calculator", "clv calculator", "ltv calculator", "ltv cac ratio calculator"],
  icon: "trending-up",
  popular: true,
  inputs: [
    currencyInput(),
    moneyInput("averageOrderValue", "Average order value", "75", "Revenue per order before acquisition cost."),
    {
      id: "purchasesPerYear",
      type: "number",
      label: "Purchases per customer per year",
      help: "Average purchase frequency while the customer remains active.",
      defaultValue: "2.4",
      min: 0,
      step: 0.01,
      inputMode: "decimal",
    },
    {
      id: "customerLifespanYears",
      type: "number",
      label: "Customer lifespan in years",
      help: "Average active relationship length.",
      defaultValue: "3",
      min: 0,
      step: 0.1,
      inputMode: "decimal",
    },
    percentInput("grossMarginPct", "Gross margin", "55", "Revenue percentage left after direct product, fulfillment and payment costs."),
    moneyInput("serviceCostPerCustomerYear", "Service cost per customer per year", "8", "Support, account or service cost per active customer-year.", { required: false }),
    moneyInput("cac", "Customer acquisition cost", "90", "Optional CAC used to calculate LTV:CAC ratio.", { required: false }),
  ],
  exampleValues: { currency: "USD", averageOrderValue: "75", purchasesPerYear: "2.4", customerLifespanYears: "3", grossMarginPct: "55", serviceCostPerCustomerYear: "8", cac: "90" },
  formula: "Revenue CLV = order value × purchase frequency × lifespan; profit CLV = revenue CLV × margin − lifetime service cost",
  formulaExplanation:
    "Revenue CLV measures sales over the average customer relationship. Gross-profit CLV is more useful for acquisition decisions because it subtracts direct costs and entered service cost before comparing value with CAC.",
  workedExample: {
    title: "Example: $75 orders, 2.4 purchases per year and a three-year lifespan",
    steps: ["Revenue CLV is $75 × 2.4 × 3 = $540.", "At a 55% gross margin, lifetime gross profit before service cost is $297.", "Three years of $8 service cost subtracts $24, leaving about $273 profit CLV.", "With $90 CAC, the LTV:CAC ratio is about 3.03."],
    result: "The customer is worth about $540 in lifetime revenue and roughly $273 in simplified gross-profit CLV before acquisition cost.",
  },
  content: [
    {
      heading: "Revenue CLV is not acquisition budget",
      paragraphs: [
        "A customer who generates $540 of revenue is not necessarily worth $540 in profit. Product cost, fulfillment, payment fees and service cost must be deducted before comparing customer value with acquisition cost.",
        "This calculator deliberately separates revenue CLV from gross-profit CLV. Use the profit figure for acquisition decisions; revenue CLV is useful mainly for scale and retention analysis.",
      ],
    },
    {
      heading: "A simple average model has limits",
      paragraphs: [
        "The formula assumes constant order value, constant frequency and a single average lifespan. Real cohorts churn gradually, expand, contract, return products and change behavior. Averages can hide the difference between a small loyal segment and many one-time buyers.",
        "The model also does not discount future cash flows. Money received years later is less valuable than money received now because of risk, inflation and the cost of capital. Treat the output as directional rather than valuation-grade.",
      ],
    },
    {
      heading: "Use LTV:CAC as a constraint, not a trophy",
      paragraphs: [
        "A 3:1 ratio is a common heuristic, but it is not a law. Early-stage companies may accept lower ratios to learn or capture strategic markets, while mature businesses may need higher ratios to cover overhead and generate profit.",
        "Payback timing matters. A strong long-term ratio can still create a cash-flow problem if acquisition cost is paid immediately and gross profit arrives slowly. Consider both the ratio and the time needed to recover CAC.",
      ],
    },
  ],
  faq: [
    { question: "How do you calculate customer lifetime value?", answer: "A simple revenue model multiplies average order value, purchase frequency and customer lifespan. Profit CLV then applies gross margin and subtracts service or retention costs." },
    { question: "Should CLV use revenue or profit?", answer: "Use both for different purposes. Revenue CLV shows scale; gross-profit CLV is more appropriate for acquisition-cost decisions." },
    { question: "What is a good LTV:CAC ratio?", answer: "A 3:1 ratio is a common planning heuristic, not a universal requirement. The appropriate ratio depends on overhead, risk, payback period, retention confidence and growth strategy." },
    { question: "Does this model churn?", answer: "Only indirectly through average lifespan. It does not model monthly churn curves, cohort expansion, discount rates or changing order values." },
  ],
  relatedCalculators: ["customer-acquisition-cost", "cpa", "break-even-roas", "profit-margin"],
  relatedArticles: [
    { href: "/blog/how-to-start-an-online-store-complete-guide", label: "Starting an Online Store in 2026", description: "Connect repeat-purchase value with product, fulfillment and acquisition economics." },
  ],
  disclaimer: "This simplified CLV model is not a financial valuation. It does not discount future cash flow, model cohorts, churn curves, refunds or changing margins.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
} satisfies CalculatorDefinition;

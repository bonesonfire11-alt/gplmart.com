import type { CalculatorDefinition } from "../types";
import { countInput, currencyInput, moneyInput } from "./shared";

export const customerAcquisitionCostCalculator = {
  id: "customer-acquisition-cost",
  slug: "customer-acquisition-cost",
  category: "marketing",
  title: "Customer Acquisition Cost Calculator",
  shortTitle: "CAC",
  h1: "Customer Acquisition Cost Calculator",
  description:
    "Free customer acquisition cost calculator. Calculate blended CAC from marketing spend, sales spend and new customers, with monthly volume and first-order coverage.",
  keywords: ["customer acquisition cost calculator", "cac calculator", "blended cac calculator", "cost to acquire a customer"],
  icon: "pie-chart",
  popular: true,
  inputs: [
    currencyInput(),
    moneyInput("marketingSpend", "Marketing acquisition spend", "18000", "Advertising, campaign, agency, content and marketing acquisition cost for the period. Be consistent about whether salaries and tools are included."),
    moneyInput("salesSpend", "Sales acquisition cost", "9000", "Sales payroll, commissions and sales-tool costs allocated to new-customer acquisition."),
    countInput("newCustomers", "New customers acquired", "160", "Customers acquired during the same period. Do not count repeat purchases as new customers."),
    countInput("periodMonths", "Period length in months", "3", "Number of months represented by the cost and customer inputs.", { step: 1 }),
    moneyInput("firstPurchaseGrossProfit", "First-purchase gross profit", "28", "Optional gross profit per first order before acquisition cost.", { required: false }),
  ],
  exampleValues: { currency: "USD", marketingSpend: "18000", salesSpend: "9000", newCustomers: "160", periodMonths: "3", firstPurchaseGrossProfit: "28" },
  formula: "CAC = (marketing acquisition cost + sales acquisition cost) ÷ new customers",
  formulaExplanation:
    "CAC is a blended business metric for a defined period. It divides total acquisition cost by the number of new customers acquired. Monthly averages normalize the same total by the period length.",
  workedExample: {
    title: "Example: $18,000 marketing and $9,000 sales cost producing 160 customers",
    steps: ["Total acquisition cost is $18,000 + $9,000 = $27,000.", "Divide by new customers: $27,000 ÷ 160 = $168.75 CAC.", "If first-purchase gross profit is $28, the first order covers about 16.6% of CAC.", "The business must recover the remaining cost through repeat purchases, retention or other margin."],
    result: "Blended CAC is $168.75 per new customer under the cost definitions entered.",
  },
  content: [
    {
      heading: "CAC is broader than CPA",
      paragraphs: [
        "Campaign CPA uses spend inside an ad platform divided by tracked actions. CAC is a business-level measure that can include media, salaries, agencies, creative production, software, sales commissions and other costs required to acquire customers.",
        "Because companies include different costs, CAC benchmarks are difficult to compare. The most important rule is internal consistency: use the same cost categories and customer definition every period so trends are meaningful.",
      ],
    },
    {
      heading: "Use the same period for costs and customers",
      paragraphs: [
        "Acquisition cost often happens before the customer converts. A monthly spreadsheet can misattribute cost when sales cycles cross periods. The period-length input helps smooth a multi-month view, but it does not solve cohort timing completely.",
        "Do not divide acquisition cost by total active customers. CAC uses new customers acquired in the period. Including existing customers would understate acquisition cost and make growth look artificially cheap.",
      ],
    },
    {
      heading: "Interpret first-purchase coverage carefully",
      paragraphs: [
        "The optional first-purchase gross profit comparison shows how much of CAC is recovered immediately. If coverage is below 100%, the acquisition is not automatically bad, but the business must rely on retention, repeat gross profit or expansion revenue to recover the difference.",
        "That makes CAC inseparable from lifetime value and cash-flow timing. A high CAC can be rational when payback is reliable; it can also create a cash crunch even if long-term unit economics appear attractive.",
      ],
    },
  ],
  faq: [
    { question: "How do you calculate customer acquisition cost?", answer: "Add marketing and sales acquisition costs for a period, then divide by new customers acquired in the same period." },
    { question: "Should salaries be included in CAC?", answer: "Often yes when they directly support acquisition, but practices vary. The key is to define and consistently apply the inclusion rule." },
    { question: "Is CAC the same as CPA?", answer: "No. CPA is normally campaign-level cost per action. CAC is a blended cost per new customer and usually includes more cost categories." },
    { question: "What is a good CAC?", answer: "There is no universal number. CAC must be compared with gross-profit lifetime value, payback period, retention, cash flow and growth objectives." },
  ],
  relatedCalculators: ["cpa", "customer-lifetime-value", "google-ads-roi", "break-even-roas"],
  relatedArticles: [],
  references: [
    { href: "https://openstax.org/books/principles-marketing/pages/15-5-sales-promotion-and-its-role-in-the-promotion-mix", label: "OpenStax Principles of Marketing: cost of customer acquisition" },
    { href: "https://online.hbs.edu/blog/post/ltv-cac", label: "Harvard Business School Online: LTV/CAC ratio" },
  ],
  disclaimer: "CAC inclusion rules vary by business. This calculator does not allocate overhead, measure payback timing or prove causality between spending and customer growth.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
} satisfies CalculatorDefinition;

import type { CalculatorDefinition } from "../types";
import { currencyInput, moneyInput, percentInput } from "./shared";

export const breakEvenRoasCalculator = {
  id: "break-even-roas",
  slug: "break-even-roas",
  category: "marketing",
  title: "Break-Even ROAS Calculator",
  shortTitle: "Break-even ROAS",
  h1: "Break-Even ROAS Calculator",
  description:
    "Free break-even ROAS calculator. Find the ROAS and maximum CPA needed to cover direct costs or hit a target profit margin from your gross margin and order value.",
  keywords: ["break even roas calculator", "target roas calculator", "maximum cpa calculator", "roas break even point"],
  icon: "target",
  popular: true,
  inputs: [
    currencyInput(),
    percentInput("grossMarginPct", "Gross margin before ads", "45", "Revenue percentage left after product, fulfillment, payment and other direct non-advertising costs."),
    percentInput("targetProfitMarginPct", "Target profit margin after ads", "15", "Profit percentage you want to remain after ad spend. Must be lower than gross margin."),
    moneyInput("averageOrderValue", "Average order value", "85", "Optional revenue per order used to translate ROAS into maximum CPA.", { required: false }),
    {
      id: "currentRoas",
      type: "number",
      label: "Current ROAS",
      help: "Optional current revenue-to-ad-spend ratio used only for comparison.",
      defaultValue: "3.2",
      min: 0,
      step: 0.01,
      inputMode: "decimal",
      required: false,
    },
  ],
  exampleValues: { currency: "USD", grossMarginPct: "45", targetProfitMarginPct: "15", averageOrderValue: "85", currentRoas: "3.2" },
  formula: "Break-even ROAS = 1 ÷ gross margin; target ROAS = 1 ÷ (gross margin − target profit margin)",
  formulaExplanation:
    "If 45% of revenue remains before ads, advertising can consume at most 45% of revenue at break-even. Because ad spend divided by revenue must be no more than 0.45, revenue divided by ad spend must be at least 1 ÷ 0.45.",
  workedExample: {
    title: "Example: 45% gross margin and 15% target profit margin",
    steps: ["Break-even ROAS is 1 ÷ 0.45 = 2.22.", "Profit remaining before ads after the target is 45% − 15% = 30% available for ads.", "Target-profit ROAS is 1 ÷ 0.30 = 3.33.", "At an $85 order value, maximum break-even CPA is $85 × 45% = $38.25."],
    result: "The campaign breaks even at about 2.22x ROAS but needs about 3.33x ROAS to leave a 15% profit margin after ads.",
  },
  content: [
    {
      heading: "Why break-even ROAS is not a universal benchmark",
      paragraphs: [
        "A 4x ROAS can be excellent for a high-margin digital product and disastrous for a low-margin physical product. The correct threshold depends on the percentage of revenue remaining after product, fulfillment, payment and other direct costs before advertising.",
        "This calculator asks for that margin directly instead of using a generic industry benchmark. The target-profit version goes one step further by reserving the profit margin you want after ad spend.",
      ],
    },
    {
      heading: "Use contribution margin, not just product margin",
      paragraphs: [
        "If shipping, packaging, payment fees or platform commissions scale with the order, they belong in the direct-cost deduction before calculating the margin input. Using product cost alone overstates the room available for advertising.",
        "Overhead, salaries, software and rent are not automatically included. If a campaign must contribute to those costs, either lower the gross-margin input conservatively or increase the target profit margin so the target ROAS reflects that requirement.",
      ],
    },
    {
      heading: "Translating ROAS into CPA",
      paragraphs: [
        "ROAS is revenue divided by ad spend. CPA is ad spend divided by conversions. When one conversion represents one order, maximum break-even CPA is average order value multiplied by gross margin. That translation is useful because ad platforms often optimize toward cost per conversion rather than revenue ratio.",
        "If conversion value varies widely or one customer places repeat orders, the simple CPA translation becomes less reliable. Use consistent attribution windows and consider whether you are measuring first-order profit or lifetime value.",
      ],
    },
  ],
  faq: [
    { question: "How do you calculate break-even ROAS?", answer: "Divide 1 by gross margin expressed as a decimal. At a 40% margin, break-even ROAS is 1 ÷ 0.40 = 2.5." },
    { question: "Is a higher ROAS always better?", answer: "Generally yes for the same cost structure, but a very high ROAS can sometimes mean the campaign is under-scaled or only capturing existing demand. Profit, volume and incrementality all matter." },
    { question: "What is the difference between break-even ROAS and target ROAS?", answer: "Break-even ROAS leaves zero profit after ad spend under your assumptions. Target ROAS reserves a chosen profit margin after ads." },
    { question: "Should lifetime value change break-even ROAS?", answer: "It can. If repeat gross profit is reliably attributable to the first acquisition, the allowable first-order CPA may rise. Model that separately and avoid counting uncertain future revenue as immediate profit." },
  ],
  relatedCalculators: ["roas", "google-ads-roi", "cpa", "dropshipping-profit"],
  relatedArticles: [],
  references: [
    { href: "https://support.google.com/google-ads/answer/13405059?hl=en", label: "Google Ads Help: conversion value per cost" },
    { href: "https://openstax.org/books/principles-managerial-accounting/pages/3-1-explain-contribution-margin-and-calculate-contribution-margin-per-unit-contribution-margin-ratio-and-total-contribution-margin", label: "OpenStax Managerial Accounting: contribution margin" },
  ],
  disclaimer: "Advertising profitability depends on attribution, margins, overhead, refunds, customer lifetime value and incrementality. This calculator does not prove that reported ad revenue was caused by ads.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
} satisfies CalculatorDefinition;

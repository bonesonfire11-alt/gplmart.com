import type { CalculatorDefinition } from "../types";
import { currencyInput, moneyInput } from "./shared";

export const roasCalculator = {
  id: "roas",
  slug: "roas",
  category: "marketing",
  title: "ROAS Calculator",
  shortTitle: "ROAS",
  h1: "ROAS Calculator",
  description:
    "Free ROAS calculator. Calculate return on ad spend, revenue per advertising dollar and profit after ad spend while keeping revenue and profit separate.",
  keywords: ["roas calculator", "return on ad spend calculator", "advertising roi calculator", "profit after ad spend"],
  icon: "megaphone",
  popular: true,
  inputs: [
    currencyInput(),
    moneyInput("adRevenue", "Revenue attributed to ads", "5000", "Revenue your attribution system assigns to the campaign, ad group or channel."),
    moneyInput("adSpend", "Advertising spend", "1000", "Media spend only unless you deliberately include agency or creative costs."),
    moneyInput("grossProfitBeforeAds", "Gross profit before ad spend", "2000", "Optional, but recommended: revenue minus product, fulfillment and other direct costs before this ad spend. It can be negative.", {
      required: false,
      min: undefined,
    }),
  ],
  exampleValues: { currency: "USD", adRevenue: "5000", adSpend: "1000", grossProfitBeforeAds: "2000" },
  formula: "ROAS = Revenue attributed to ads ÷ Advertising spend",
  formulaExplanation:
    "ROAS is a revenue-efficiency ratio. A 5.00x ROAS means the campaign produced five currency units of attributed revenue for each unit of media spend. It does not subtract product cost or overhead, so it is not a profit ratio by itself.",
  workedExample: {
    title: "Example: $5,000 attributed revenue from $1,000 spend",
    steps: ["Divide revenue by spend: $5,000 ÷ $1,000 = 5.", "Express the result as a ratio: 5.00x ROAS.", "If gross profit before ads was $2,000, subtract spend: $2,000 − $1,000 = $1,000 profit after ads.", "The profit-on-ad-spend ratio is $2,000 ÷ $1,000 = 2.00x, which is different from the 5.00x ROAS."],
    result: "The campaign has a 5.00x ROAS and, in this example, $1,000 of profit after ad spend before overhead and taxes.",
  },
  content: [
    {
      heading: "What ROAS measures - and what it does not",
      paragraphs: [
        "Return on ad spend compares attributed revenue with media spend. It answers a narrow question: how much revenue did the advertising platform or attribution model connect to each unit of spend? That makes it useful for comparing campaigns quickly, especially when they sell similar products with similar margins.",
        "ROAS does not prove profitability. Revenue is not profit. Product cost, shipping, payment fees, marketplace commissions, discounts, returns, agency fees and overhead can turn a visually impressive ROAS into a loss. That is why this calculator includes an optional gross-profit input and reports profit after ad spend separately.",
      ],
    },
    {
      heading: "ROAS vs. profit-on-ad-spend",
      paragraphs: [
        "A revenue-based ROAS of 4.00x means four currency units of revenue per unit of ad spend. If only half of that revenue remains after direct costs, the gross-profit ratio is only 2.00x before advertising. After subtracting the ad spend itself, the remaining contribution may be much smaller.",
        "Different teams use labels such as POAS, profit ROAS or contribution ROAS inconsistently. The important habit is not the acronym; it is stating the numerator. Write “revenue ROAS” or “gross-profit-to-spend ratio” explicitly in reports so nobody mistakes one for the other.",
      ],
      list: ["Revenue ROAS = attributed revenue ÷ ad spend", "Gross-profit ratio = gross profit before ads ÷ ad spend", "Profit after ads = gross profit before ads − ad spend"],
    },
    {
      heading: "What is a good ROAS?",
      paragraphs: [
        "There is no universal good ROAS because the break-even ratio depends on gross margin. A business keeping 25% of revenue after direct costs needs at least 4.00x revenue ROAS just to cover ad spend before overhead. A business keeping 70% may break even near 1.43x. Volume, lifetime value and strategic purpose also change the answer.",
        "Attribution quality matters just as much as margin. Platform-reported revenue can overcount view-through conversions, brand searches or customers who would have purchased anyway. Before scaling spend based on ROAS, check whether the measurement is last-click, data-driven, platform-reported, blended or incrementality-tested.",
      ],
    },
    {
      heading: "How to use ROAS in budget decisions",
      paragraphs: [
        "Use ROAS as a comparative signal, not the entire decision. Pair it with conversion volume, customer acquisition cost, contribution margin, inventory capacity, repeat purchase behavior and payback period. A lower-ROAS campaign can be valuable if it brings new customers with strong lifetime value; a high-ROAS campaign can be too small or too dependent on existing demand to scale.",
        "For a strict profitability check, calculate the margin break-even ROAS first: divide 1 by the gross margin expressed as a decimal. If your gross margin is 40%, break-even revenue ROAS is 1 ÷ 0.40 = 2.50x. Anything below that loses money on a simple direct-cost basis before overhead.",
      ],
    },
  ],
  faq: [
    {
      question: "How is ROAS calculated?",
      answer: "ROAS is revenue attributed to advertising divided by advertising spend. A campaign with $5,000 attributed revenue and $1,000 spend has a 5.00x ROAS.",
    },
    {
      question: "Is ROAS the same as ROI?",
      answer: "No. ROAS usually compares revenue with media spend. ROI normally measures profit relative to an investment after costs. The terms are often misused interchangeably in marketing reports.",
    },
    {
      question: "Can a high ROAS still lose money?",
      answer: "Yes. If product costs, shipping, fees, discounts or overhead consume most of the revenue, even a high revenue ROAS can produce little or no profit.",
    },
    {
      question: "What happens when ad spend is zero?",
      answer: "ROAS is undefined when spend is zero because the formula divides by spend. Organic or zero-cost revenue should not be reported as an infinite ROAS.",
    },
  ],
  relatedCalculators: ["profit-margin", "break-even", "percentage"],
  relatedArticles: [
    {
      href: "/blog/how-to-start-an-online-store-complete-guide",
      label: "Starting an Online Store in 2026",
      description: "Build the unit economics underneath your advertising decisions.",
    },
    {
      href: "/blog/shopify-review-honest-assessment",
      label: "Shopify Review 2026",
      description: "Platform fees and operating costs belong in the same profitability conversation as ad spend.",
    },
  ],
  disclaimer:
    "Attribution models differ and may overstate or understate advertising-caused revenue. This calculator performs arithmetic only; validate measurement quality before making budget decisions.",
  lastReviewed: "2026-12-27",
} satisfies CalculatorDefinition;

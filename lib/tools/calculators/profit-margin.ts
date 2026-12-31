import type { CalculatorDefinition } from "../types";
import { currencyInput, moneyInput } from "./shared";

export const profitMarginCalculator = {
  id: "profit-margin",
  slug: "profit-margin",
  category: "business",
  title: "Profit Margin Calculator",
  shortTitle: "Profit margin",
  h1: "Profit Margin Calculator",
  description:
    "Free profit margin calculator. Calculate gross profit, margin percentage, markup and cost share from revenue and cost, with the formula explained.",
  keywords: ["profit margin calculator", "gross margin calculator", "margin vs markup", "gross profit calculator"],
  icon: "pie-chart",
  popular: true,
  inputs: [
    currencyInput(),
    moneyInput("revenue", "Revenue or selling price", "1200", "The total amount received for the product, service or order before subtracting costs."),
    moneyInput("cost", "Cost", "750", "The direct cost of producing or buying what was sold. Use a consistent cost basis for comparable results."),
  ],
  exampleValues: { currency: "USD", revenue: "1200", cost: "750" },
  formula: "Profit margin = (Revenue − Cost) ÷ Revenue × 100",
  formulaExplanation:
    "Profit margin expresses profit as a percentage of the selling price. Because revenue is the denominator, margin shows how much of each currency unit collected remains after direct cost.",
  workedExample: {
    title: "Example: selling a product for $1,200 that costs $750",
    steps: ["Subtract cost from revenue: $1,200 − $750 = $450 gross profit.", "Divide profit by revenue: $450 ÷ $1,200 = 0.375.", "Convert to a percentage: 0.375 × 100 = 37.5% margin.", "For comparison, markup is $450 ÷ $750 = 60%."],
    result: "The gross profit is $450, the profit margin is 37.5%, and the equivalent markup is 60%.",
  },
  content: [
    {
      heading: "What profit margin tells you",
      paragraphs: [
        "Profit margin measures the share of revenue that remains after direct costs. If a business collects $100 and keeps $25 after the direct cost of the sale, its margin is 25%. The metric is useful because it scales: you can compare a small order, a product line or an entire business without being distracted by their different revenue sizes.",
        "Margin is not the same as the amount of cash in the bank. It normally excludes overhead, taxes, interest and owner compensation unless you deliberately include those items in the cost input. For pricing decisions, decide first whether you are calculating gross margin, contribution margin or net margin, then use the same definition every time.",
      ],
    },
    {
      heading: "Margin vs. markup",
      paragraphs: [
        "Margin and markup describe the same profit from different directions. Margin divides profit by revenue. Markup divides profit by cost. Because cost is usually lower than revenue, the markup percentage is usually higher than the margin percentage.",
        "Confusing the two can be expensive. If you want a 40% margin but accidentally apply a 40% markup, your actual margin will be only 28.57%. The calculator therefore shows both numbers side by side so the difference is visible rather than hidden in a pricing spreadsheet.",
      ],
      list: ["Margin = profit ÷ revenue × 100", "Markup = profit ÷ cost × 100", "A positive margin does not mean the business covers all overhead; it only describes the inputs you supplied."],
    },
    {
      heading: "Which costs should you include?",
      paragraphs: [
        "For a physical product, direct cost commonly includes wholesale cost, manufacturing cost, inbound freight, packaging and payment or marketplace fees when they scale with the order. For services, it may include contractor labor, software usage or other delivery costs. Fixed costs such as rent and salaries are usually analyzed separately.",
        "The right answer depends on the decision. A quick product-pricing check might use only product cost and shipping. A channel-profitability check should include marketplace commissions, payment fees, pick-pack labor and expected returns. The calculator accepts one cost figure, so add the relevant direct costs together before entering them.",
      ],
    },
    {
      heading: "How to use the result responsibly",
      paragraphs: [
        "A healthy margin depends on the industry, volume, risk and cost structure. A low-margin business can work with high volume and tight operations; a high-margin business can still fail if sales volume is too low to cover fixed expenses. Treat the result as a pricing and cost-control signal, not as a universal pass-or-fail score.",
        "If the result is negative, revenue is below the entered cost. That may be acceptable as a deliberate loss leader, but it is not sustainable as the default economics of the product. Test how sensitive the margin is to small price changes, supplier increases, shipping changes and discounting before committing to the price.",
      ],
    },
  ],
  faq: [
    {
      question: "Is profit margin calculated from revenue or cost?",
      answer: "Profit margin is calculated by dividing profit by revenue. Markup is the related measure that divides profit by cost.",
    },
    {
      question: "Can profit margin be negative?",
      answer: "Yes. A negative margin means the entered cost is higher than revenue, so the sale loses money before overhead and other expenses.",
    },
    {
      question: "What happens if cost is zero?",
      answer: "When revenue is positive and cost is zero, profit margin is 100%. Markup is undefined because markup divides by cost and division by zero has no finite result.",
    },
    {
      question: "Is gross margin the same as net margin?",
      answer: "No. Gross margin normally uses direct cost only. Net margin subtracts operating expenses, interest, taxes and other costs. This calculator calculates the margin for the cost figure you enter.",
    },
  ],
  relatedCalculators: ["markup", "break-even", "percentage"],
  relatedArticles: [
    {
      href: "/blog/how-to-start-an-online-store-complete-guide",
      label: "Starting an Online Store in 2026",
      description: "A practical guide to store economics, product selection and launch decisions.",
    },
    {
      href: "/blog/shopify-review-honest-assessment",
      label: "Shopify Review 2026",
      description: "Understand platform costs before deciding what margin your store needs.",
    },
  ],
  references: [
    { href: "https://openstax.org/books/entrepreneurship/pages/9-4-developing-startup-financial-statements-and-projections", label: "OpenStax Entrepreneurship: profit margin and startup financial statements" },
  ],
  disclaimer:
    "This calculator is for education and planning. It does not account for taxes, financing, inventory valuation rules or industry-specific accounting treatment.",
  lastReviewed: "2026-12-27",
} satisfies CalculatorDefinition;

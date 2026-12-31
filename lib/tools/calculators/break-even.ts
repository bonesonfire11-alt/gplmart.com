import type { CalculatorDefinition } from "../types";
import { currencyInput, moneyInput } from "./shared";

export const breakEvenCalculator = {
  id: "break-even",
  slug: "break-even",
  category: "finance",
  title: "Break-Even Calculator",
  shortTitle: "Break-even",
  h1: "Break-Even Calculator",
  description:
    "Free break-even calculator. Calculate break-even units, break-even revenue, contribution margin and profit at different sales volumes.",
  keywords: ["break even calculator", "break-even point calculator", "contribution margin calculator", "business break even"],
  icon: "scale",
  popular: true,
  inputs: [
    currencyInput(),
    moneyInput("fixedCosts", "Fixed costs", "3000", "Costs that do not change with each unit sold over the relevant range, such as rent, salaries, software or a project setup cost."),
    moneyInput("unitPrice", "Price per unit", "80", "The expected selling price for one unit, order, subscription period or project unit."),
    moneyInput("variableCost", "Variable cost per unit", "45", "Cost incurred for each additional unit sold, such as product cost, shipping, packaging, payment fees or contractor delivery cost."),
  ],
  exampleValues: { currency: "USD", fixedCosts: "3000", unitPrice: "80", variableCost: "45" },
  formula: "Break-even units = Fixed costs ÷ (Price per unit − Variable cost per unit)",
  formulaExplanation:
    "Price minus variable cost is the contribution margin per unit. Each sale contributes that amount toward fixed costs. Break-even occurs when accumulated contribution exactly equals fixed costs.",
  workedExample: {
    title: "Example: $3,000 fixed costs, $80 price and $45 variable cost",
    steps: ["Calculate contribution margin: $80 − $45 = $35 per unit.", "Divide fixed costs by contribution: $3,000 ÷ $35 = 85.71 units.", "Round up because partial units usually cannot be sold: 86 whole units.", "Calculate exact break-even revenue: 85.71 × $80 = $6,857.14."],
    result: "The exact break-even point is 85.71 units, so the business must sell 86 whole units to pass break-even.",
  },
  content: [
    {
      heading: "What the break-even point means",
      paragraphs: [
        "The break-even point is the sales volume at which total contribution equals fixed costs. Below that volume the operation loses money; above it each additional unit adds the contribution margin as profit, assuming the cost structure does not change. It is one of the fastest ways to test whether a price, product or project has plausible economics.",
        "Break-even analysis is most useful before money is committed. If a product requires 10,000 units to break even but realistic demand is 2,000, the problem is visible immediately. If only 50 units are needed, the next question becomes whether the market, operations and cash flow can support that volume.",
      ],
    },
    {
      heading: "Contribution margin is the engine",
      paragraphs: [
        "Contribution margin per unit is the selling price minus the variable cost of that unit. It is the amount each sale contributes toward fixed costs and then profit. A high price does not help if variable costs consume nearly all of it; a modest price can work when delivery cost is low and volume is strong.",
        "Be careful with costs that look fixed but behave like variable costs at scale. Payment processing, marketplace commissions, packaging, shipping and usage-based software often grow with each order. If they scale with sales, include them in variable cost rather than fixed cost.",
      ],
      list: ["Fixed costs: exist even at zero sales within the relevant range", "Variable costs: increase with each additional sale", "Contribution margin: price minus variable cost per unit"],
    },
    {
      heading: "Why the exact and rounded answers differ",
      paragraphs: [
        "The formula often produces a fractional unit, such as 85.71. That is the mathematically exact point where profit is zero. In practice many businesses cannot sell a fraction of a product, so the calculator also shows the next whole unit. Selling exactly 85 units in the example would still leave a small loss; selling 86 moves past break-even.",
        "For subscriptions, services or digital products, the meaning of a “unit” may be one subscriber-month, one billable hour or one project milestone. Define the unit before entering numbers and keep the price and variable cost on the same unit basis.",
      ],
    },
    {
      heading: "Limits of break-even analysis",
      paragraphs: [
        "The model assumes price and variable cost stay constant across the volume range. Real businesses discount, incur stepped costs, hire additional staff, hit capacity constraints or change supplier pricing as volume grows. Treat the result as a first-order planning tool rather than a forecast.",
        "It also says nothing about timing or cash flow. A business can pass break-even on paper and still fail because customers pay late, inventory must be purchased months in advance or fixed costs arrive before revenue. Pair break-even analysis with a cash-flow forecast for real launch decisions.",
      ],
    },
  ],
  faq: [
    {
      question: "How do you calculate break-even units?",
      answer: "Divide fixed costs by contribution margin per unit. Contribution margin per unit is the selling price minus variable cost per unit.",
    },
    {
      question: "What if variable cost is higher than price?",
      answer: "There is no positive sales-volume break-even point. Each sale loses contribution margin, so selling more units increases the loss rather than covering fixed costs.",
    },
    {
      question: "Is break-even revenue the same as break-even units?",
      answer: "No. Break-even units measure sales volume. Break-even revenue is that exact unit volume multiplied by the unit price.",
    },
    {
      question: "Should fixed costs include salaries?",
      answer: "Include salaries if they do not change with each unit sold during the relevant period. If labor is hired per order or per hour of delivery, treat the relevant portion as variable cost instead.",
    },
  ],
  relatedCalculators: ["profit-margin", "markup", "roas"],
  relatedArticles: [
    {
      href: "/blog/how-to-start-an-online-store-complete-guide",
      label: "Starting an Online Store in 2026",
      description: "Estimate demand and cost structure before committing to a store launch.",
    },
  ],
  references: [
    { href: "https://openstax.org/books/principles-managerial-accounting/pages/3-2-calculate-a-break-even-point-in-units-and-dollars", label: "OpenStax Managerial Accounting: break-even point in units and dollars" },
  ],
  disclaimer:
    "Break-even output is a simplified planning estimate. It does not include taxes, financing, capacity changes, stepped costs, seasonality or cash-flow timing.",
  lastReviewed: "2026-12-27",
} satisfies CalculatorDefinition;

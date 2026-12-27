import type { CalculatorDefinition } from "../types";
import { currencyInput, moneyInput } from "./shared";

export const markupCalculator = {
  id: "markup",
  slug: "markup",
  category: "ecommerce",
  title: "Markup Calculator",
  shortTitle: "Markup",
  h1: "Markup Calculator",
  description:
    "Free markup calculator. Calculate selling price from cost and markup, or reverse-calculate markup, profit and equivalent margin from cost and price.",
  keywords: ["markup calculator", "markup percentage calculator", "cost plus pricing calculator", "margin vs markup"],
  icon: "receipt",
  popular: true,
  inputs: [
    {
      id: "mode",
      type: "select",
      label: "Calculation mode",
      defaultValue: "price",
      help: "Choose whether you know the markup percentage or already know the selling price.",
      options: [
        { value: "price", label: "Calculate selling price from markup" },
        { value: "markup", label: "Calculate markup from selling price" },
      ],
    },
    currencyInput(),
    moneyInput("cost", "Cost per unit", "50", "The direct cost of one unit before markup."),
    {
      id: "markupPct",
      type: "number",
      label: "Markup percentage",
      help: "The percentage added to cost. For example, 40 means cost plus 40%.",
      defaultValue: "40",
      min: 0,
      step: 0.01,
      inputMode: "decimal",
      visibleWhen: { inputId: "mode", equals: "price" },
    },
    moneyInput("price", "Selling price", "70", "The actual or proposed selling price per unit.", {
      visibleWhen: { inputId: "mode", equals: "markup" },
    }),
  ],
  exampleValues: { mode: "price", currency: "USD", cost: "50", markupPct: "40", price: "70" },
  formula: "Markup = (Selling price − Cost) ÷ Cost × 100; Selling price = Cost × (1 + Markup ÷ 100)",
  formulaExplanation:
    "Markup measures profit relative to cost. Cost-plus pricing starts with cost and adds a chosen percentage. Reverse markup starts with an existing price and measures how far it sits above cost.",
  workedExample: {
    title: "Example: $50 cost with a 40% markup",
    steps: ["Convert markup to decimal form: 40 ÷ 100 = 0.40.", "Calculate the markup amount: $50 × 0.40 = $20.", "Add markup to cost: $50 + $20 = $70 selling price.", "Calculate equivalent margin: $20 ÷ $70 × 100 = 28.57%."],
    result: "The selling price is $70, profit is $20 per unit, markup is 40%, and equivalent profit margin is 28.57%.",
  },
  content: [
    {
      heading: "How cost-plus markup pricing works",
      paragraphs: [
        "Cost-plus pricing begins with what a unit costs you and adds a percentage on top. It is simple to apply across a catalog, easy to teach to a team and useful when supplier costs change frequently. Many wholesalers, retailers and service businesses use markup as a first-pass pricing rule before checking competitors and customer demand.",
        "The simplicity is also the limitation. Cost-plus pricing does not know what customers are willing to pay, how strong your brand is, or whether competitors sell the same item for less. Use markup to establish a floor and a consistent starting point, then test demand, conversion rate and total profitability.",
      ],
    },
    {
      heading: "Markup is not margin",
      paragraphs: [
        "Markup divides profit by cost. Margin divides the same profit by selling price. Because the denominators are different, the percentages are different. A 100% markup produces a 50% margin; a 50% markup produces a 33.33% margin; a 25% markup produces a 20% margin.",
        "This distinction matters most when a business sets a margin target. If finance asks for a 30% margin and the merchandising team applies a 30% markup, the business will miss the target. The equivalent margin is shown with every result to prevent that translation error.",
      ],
      list: ["Use markup when your pricing process starts from cost.", "Use margin when your target is expressed as a share of selling price.", "Never mix the two terms in the same pricing sheet without labeling them."],
    },
    {
      heading: "Choosing a realistic markup",
      paragraphs: [
        "There is no universal correct markup. Consumable goods, luxury products, handmade items, digital services and commodity products all support different pricing power. The right markup must cover direct costs, contribute to overhead, absorb discounts and returns, and leave room for profit at the sales volume you can realistically achieve.",
        "A low markup can still be rational for a fast-moving product with low handling cost. A high markup can be necessary for slow inventory, high service expectations or products with significant risk. The percentage is only a starting point; total profit depends on volume, refunds, acquisition cost and operational complexity.",
      ],
    },
    {
      heading: "When to use the reverse calculation",
      paragraphs: [
        "Use reverse markup when the market already sets the price. If competitors cluster around $70, enter your cost and that price to see the markup and margin you can actually achieve. This is often more useful than blindly applying a target markup because it exposes products whose cost structure cannot support the market price.",
        "If the result is negative, the price is below cost. That may be a temporary promotion, a clearance decision or a deliberate loss leader, but it should be a conscious decision with a measurable purpose rather than an accidental spreadsheet outcome.",
      ],
    },
  ],
  faq: [
    {
      question: "How do you calculate markup percentage?",
      answer: "Subtract cost from selling price, divide the result by cost, then multiply by 100. For example, a $20 profit on a $50 cost is a 40% markup.",
    },
    {
      question: "What is the difference between markup and margin?",
      answer: "Markup divides profit by cost. Margin divides profit by selling price. They describe the same profit using different denominators, so the percentages are not interchangeable.",
    },
    {
      question: "Can markup be negative?",
      answer: "Yes. If the selling price is below cost, markup and profit are negative. In price-from-markup mode this calculator restricts markup to non-negative values because negative markup is usually better analyzed as a discount or loss.",
    },
    {
      question: "Is a higher markup always better?",
      answer: "No. A higher markup can reduce conversion rate or make a product uncompetitive. Total profit depends on both unit profit and sales volume.",
    },
  ],
  relatedCalculators: ["profit-margin", "break-even", "roas"],
  relatedArticles: [
    {
      href: "/blog/how-to-start-an-online-store-complete-guide",
      label: "Starting an Online Store in 2026",
      description: "Use markup alongside demand, platform costs and fulfillment economics.",
    },
    {
      href: "/blog/boxing-day-ecommerce-tech-trends",
      label: "Boxing Day Tech Sales Exposed",
      description: "A useful reminder that discount percentages and real pricing are not always the same thing.",
    },
  ],
  disclaimer:
    "Pricing outcomes depend on demand, competition, taxes, returns, fees and overhead. This calculator performs the math but does not recommend a market price.",
  lastReviewed: "2026-12-27",
} satisfies CalculatorDefinition;

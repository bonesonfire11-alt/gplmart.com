import type { CalculatorDefinition } from "../types";
import { countInput, currencyInput, moneyInput } from "./shared";

export const cpaCalculator = {
  id: "cpa",
  slug: "cpa",
  category: "marketing",
  title: "CPA Calculator",
  shortTitle: "CPA",
  h1: "CPA Calculator",
  description:
    "Free CPA calculator. Calculate cost per acquisition from ad spend and conversions, compare against target CPA, or reverse-plan budget and conversion volume.",
  keywords: ["cpa calculator", "cost per acquisition calculator", "cost per conversion calculator", "advertising cpa calculator"],
  icon: "target",
  inputs: [
    {
      id: "mode",
      type: "select",
      label: "Calculation mode",
      defaultValue: "rate",
      help: "Calculate actual CPA or reverse-plan budget and conversions from a target CPA.",
      options: [
        { value: "rate", label: "Calculate CPA" },
        { value: "budget", label: "Budget needed for conversion goal" },
        { value: "conversions", label: "Conversions available from budget" },
      ],
    },
    currencyInput(),
    moneyInput("spend", "Ad spend or budget", "2500", "Measured spend, or budget used in conversion-estimate mode.", {
      visibleWhen: { inputId: "mode", equals: ["rate", "conversions"] },
    }),
    countInput("conversions", "Conversions or conversion goal", "72", "Measured tracked acquisitions, or target conversions in budget mode.", {
      visibleWhen: { inputId: "mode", equals: ["rate", "budget"] },
    }),
    moneyInput("targetCpa", "Target or expected CPA", "35", "Planning CPA used in reverse modes.", {
      visibleWhen: { inputId: "mode", equals: ["budget", "conversions"] },
    }),
    moneyInput("comparisonCpa", "Target CPA for comparison", "35", "Optional target used to compare actual CPA.", {
      required: false,
      visibleWhen: { inputId: "mode", equals: "rate" },
    }),
  ],
  exampleValues: { mode: "rate", currency: "USD", spend: "2500", conversions: "72", targetCpa: "35", comparisonCpa: "35" },
  formula: "CPA = advertising spend ÷ conversions",
  formulaExplanation:
    "CPA is the average advertising cost of one tracked acquisition or conversion. Reverse modes multiply target conversions by target CPA or divide budget by expected CPA.",
  workedExample: {
    title: "Example: $2,500 spend producing 72 conversions",
    steps: ["Divide spend by conversions: $2,500 ÷ 72.", "The average CPA is about $34.72.", "Compared with a $35 target, the campaign is about 0.8% below target before rounding."],
    result: "The campaign CPA is approximately $34.72 under the supplied conversion definition.",
  },
  content: [
    {
      heading: "CPA is not customer acquisition cost",
      paragraphs: [
        "CPA normally measures advertising spend divided by tracked actions in a campaign or channel. Customer acquisition cost is broader: it can include marketing salaries, sales salaries, software, creative production and all acquisition spending across a business period.",
        "Use CPA to evaluate a campaign action. Use CAC to evaluate the cost of acquiring customers at the business level. They can move differently when tracking is incomplete or when costs sit outside the ad platform.",
      ],
    },
    {
      heading: "Define the acquisition carefully",
      paragraphs: [
        "A purchase, lead, trial, registration and add-to-cart can all be called conversions. Their economics are not interchangeable. If the action is a lead rather than a customer, CPA is only the first stage of acquisition cost and must be combined with close rate and downstream cost.",
        "Attribution also matters. View-through conversions, modeled conversions and multiple conversion actions can make CPA look lower without producing the same number of real new customers.",
      ],
    },
    {
      heading: "Use reverse CPA cautiously",
      paragraphs: [
        "Budget mode assumes target CPA stays flat. In practice CPA often worsens as spend scales because the easiest high-intent conversions are captured first. Treat the estimate as a planning baseline and test sensitivity at less favorable CPAs.",
        "A target CPA should come from unit economics, not from what a platform recommends. Calculate the maximum you can afford from margin, return rates and customer value before setting the target.",
      ],
    },
  ],
  faq: [
    { question: "How do you calculate CPA?", answer: "Divide advertising spend by conversions or acquisitions. For example, $1,000 divided by 40 conversions is a $25 CPA." },
    { question: "What is the difference between CPA and CAC?", answer: "CPA is usually a campaign-level cost per tracked action. CAC is broader business-level customer acquisition cost and may include sales, salaries, tools and all marketing spend." },
    { question: "Can CPA be lower while profit gets worse?", answer: "Yes. Conversion quality, refund rate, order value or margin can deteriorate even when CPA falls. CPA is not a profitability metric by itself." },
    { question: "How many conversions can a $2,000 budget produce?", answer: "Divide budget by expected CPA. At a $40 CPA, the estimate is 50 conversions, assuming CPA remains constant." },
  ],
  relatedCalculators: ["customer-acquisition-cost", "break-even-roas", "conversion-rate", "cpc"],
  relatedArticles: [
    { href: "/blog/how-to-start-an-online-store-complete-guide", label: "Starting an Online Store in 2026", description: "Use CPA targets grounded in product economics rather than ad-platform averages." },
  ],
  disclaimer: "CPA depends on conversion definitions and attribution. It is not proof of incremental customer acquisition or profitability.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
} satisfies CalculatorDefinition;

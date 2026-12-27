import type { CalculatorDefinition } from "../types";
import { countInput, currencyInput, moneyInput } from "./shared";

export const cpcCalculator = {
  id: "cpc",
  slug: "cpc",
  category: "marketing",
  title: "CPC Calculator",
  shortTitle: "CPC",
  h1: "CPC Calculator",
  description:
    "Free cost per click calculator. Calculate CPC from ad spend and clicks, estimate the budget for a click goal, or estimate clicks available from a budget.",
  keywords: ["cpc calculator", "cost per click calculator", "ppc cost calculator", "ad spend per click calculator"],
  icon: "dollar",
  inputs: [
    {
      id: "mode",
      type: "select",
      label: "Calculation mode",
      defaultValue: "rate",
      help: "Calculate actual CPC or plan budget and click volume from an expected CPC.",
      options: [
        { value: "rate", label: "Calculate CPC" },
        { value: "budget", label: "Budget needed for click goal" },
        { value: "clicks", label: "Clicks available from budget" },
      ],
    },
    currencyInput(),
    moneyInput("spend", "Ad spend or budget", "1000", "Spend for measured CPC, or budget for estimating clicks.", {
      visibleWhen: { inputId: "mode", equals: ["rate", "clicks"] },
    }),
    countInput("clicks", "Clicks or click goal", "620", "Measured clicks, or target clicks in budget mode.", {
      visibleWhen: { inputId: "mode", equals: ["rate", "budget"] },
    }),
    moneyInput("targetCpc", "Target or expected CPC", "1.65", "Planning CPC used in reverse modes.", {
      visibleWhen: { inputId: "mode", equals: ["budget", "clicks"] },
    }),
  ],
  exampleValues: { mode: "rate", currency: "USD", spend: "1000", clicks: "620", targetCpc: "1.65" },
  formula: "CPC = advertising spend ÷ clicks",
  formulaExplanation:
    "Cost per click is an average. Reverse modes multiply clicks by target CPC or divide budget by expected CPC. Actual auction clicks can cost different amounts even when the average matches the target.",
  workedExample: {
    title: "Example: $1,000 spend producing 620 clicks",
    steps: ["Divide spend by clicks: $1,000 ÷ 620.", "The average CPC is about $1.61.", "At that same CPC, a 1,000-click goal would require about $1,613."],
    result: "The campaign CPC is approximately $1.61 under the click definition used.",
  },
  content: [
    {
      heading: "Average CPC is not a bid",
      paragraphs: [
        "A maximum bid is a ceiling or control input. Average CPC is the measured result of auction prices, ad rank, competition and delivery. Your average can be far below a maximum bid or rise toward it as inventory becomes more competitive.",
        "Use reverse CPC planning as a scenario rather than a guarantee. The first clicks in a campaign are often the cheapest or easiest; costs can rise as frequency increases or the audience becomes saturated.",
      ],
    },
    {
      heading: "Match the click definition",
      paragraphs: [
        "Cost per link click and cost per all click are different metrics. On social platforms especially, all clicks may include interactions that do not produce a landing-page session. For budget planning tied to website traffic, use the click type closest to actual destination visits.",
        "Analytics sessions can differ from ad-platform clicks because of consent, redirects, page abandonment, tracking loss and attribution. A small gap is normal; a large gap deserves measurement investigation.",
      ],
    },
    {
      heading: "Evaluate CPC with downstream economics",
      paragraphs: [
        "A low CPC is not automatically efficient. If low-cost clicks do not convert, the campaign can still have an unacceptable CPA. Conversely, expensive high-intent clicks can be profitable when conversion rate and order value are strong.",
        "Use CPC as an input to broader calculations such as conversion rate, CPA, ROAS and profit-based ROI rather than optimizing it in isolation.",
      ],
    },
  ],
  faq: [
    { question: "How do you calculate CPC?", answer: "Divide total advertising spend by total clicks. CPC is an average across the reporting period or campaign segment." },
    { question: "Is CPC the same as PPC?", answer: "PPC means pay-per-click, the pricing model. CPC means cost per click, the measured average cost under that model." },
    { question: "Why is my average CPC different from my bid?", answer: "Auction systems charge based on competition, ad rank, quality, placement and bid strategy. Average CPC is an outcome; a bid is an input or constraint." },
    { question: "How much budget do I need for 1,000 clicks?", answer: "Multiply 1,000 by expected CPC. At $1.65 expected CPC, the estimate is $1,650 before accounting for auction variability." },
  ],
  relatedCalculators: ["ctr", "cpm", "conversion-rate", "cpa"],
  relatedArticles: [
    { href: "/blog/how-to-start-an-online-store-complete-guide", label: "Starting an Online Store in 2026", description: "Avoid evaluating click cost separately from store conversion and margin." },
  ],
  disclaimer: "CPC scenarios are not auction forecasts. Platform click definitions and analytics sessions may differ, and costs can change as delivery scales.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
} satisfies CalculatorDefinition;

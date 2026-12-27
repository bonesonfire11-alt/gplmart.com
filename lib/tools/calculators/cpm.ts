import type { CalculatorDefinition } from "../types";
import { countInput, currencyInput, moneyInput } from "./shared";

export const cpmCalculator = {
  id: "cpm",
  slug: "cpm",
  category: "marketing",
  title: "CPM Calculator",
  shortTitle: "CPM",
  h1: "CPM Calculator",
  description:
    "Free CPM calculator. Calculate cost per thousand impressions, estimate the budget needed for an impression goal, or forecast impressions from a media budget.",
  keywords: ["cpm calculator", "cost per thousand impressions calculator", "impression cost calculator", "media budget calculator"],
  icon: "bar-chart",
  inputs: [
    {
      id: "mode",
      type: "select",
      label: "Calculation mode",
      defaultValue: "rate",
      help: "Calculate actual CPM or plan impressions and budget from an expected CPM.",
      options: [
        { value: "rate", label: "Calculate CPM" },
        { value: "budget", label: "Budget needed for impression goal" },
        { value: "impressions", label: "Impressions available from budget" },
      ],
    },
    currencyInput(),
    moneyInput("spend", "Media spend or budget", "1200", "Spend for measured CPM, or budget for estimating impressions.", {
      visibleWhen: { inputId: "mode", equals: ["rate", "impressions"] },
    }),
    countInput("impressions", "Impressions or impression goal", "150000", "Measured impressions, or target impressions in budget mode.", {
      visibleWhen: { inputId: "mode", equals: ["rate", "budget"] },
    }),
    moneyInput("targetCpm", "Target or expected CPM", "10", "Planning CPM used in reverse modes.", {
      visibleWhen: { inputId: "mode", equals: ["budget", "impressions"] },
    }),
  ],
  exampleValues: { mode: "rate", currency: "USD", spend: "1200", impressions: "150000", targetCpm: "10" },
  formula: "CPM = spend ÷ impressions × 1,000",
  formulaExplanation:
    "CPM normalizes media cost to one thousand impressions. Reverse modes divide the impression goal by one thousand and multiply by CPM, or divide budget by CPM and multiply by one thousand.",
  workedExample: {
    title: "Example: $1,200 spend producing 150,000 impressions",
    steps: ["Divide spend by impressions: $1,200 ÷ 150,000 = $0.008 per impression.", "Multiply by 1,000: $0.008 × 1,000 = $8 CPM.", "At that CPM, one million impressions would cost about $8,000."],
    result: "The CPM is $8 under the supplied spend and impression definitions.",
  },
  content: [
    {
      heading: "What CPM does and does not measure",
      paragraphs: [
        "CPM measures the cost of impressions, not attention, viewability, clicks or outcomes. It is useful for comparing media cost at the delivery layer, but it cannot tell you whether the impressions were valuable.",
        "A cheap CPM can be expensive in business terms if impressions are unviewable, irrelevant or low-intent. Pair CPM with CTR, conversion rate and cost per result before judging efficiency.",
      ],
    },
    {
      heading: "Served, viewable and reach are different",
      paragraphs: [
        "Served impressions count delivery. Viewable impressions apply a visibility standard. Reach estimates unique people rather than total exposures. These denominators can produce materially different CPM values for the same spend.",
        "When comparing platforms or reports, use the same impression definition. If one report uses viewable impressions and another uses served impressions, the cheaper-looking CPM may be an artifact of denominator inflation.",
      ],
    },
    {
      heading: "Use reverse CPM for media planning",
      paragraphs: [
        "Budget mode converts an impression target into cost at an expected CPM. Impressions mode reverses the calculation. Both assume average CPM remains constant, which becomes less reliable as campaigns scale or audience inventory tightens.",
        "Frequency matters too. One million impressions across a small audience can mean the same people see the ad repeatedly, so check reach and frequency before celebrating delivery volume.",
      ],
    },
  ],
  faq: [
    { question: "How do you calculate CPM?", answer: "Divide spend by impressions and multiply by 1,000. For example, $500 for 100,000 impressions is a $5 CPM." },
    { question: "Is lower CPM always better?", answer: "No. Low-cost impressions can be low-quality or poorly targeted. Measure downstream clicks, conversions and result cost as well." },
    { question: "What is the difference between CPM and CPC?", answer: "CPM is cost per thousand impressions. CPC is cost per click. CPM measures delivery cost before engagement; CPC measures the cost of click outcomes." },
    { question: "How many impressions can $1,000 buy?", answer: "Divide budget by CPM and multiply by 1,000. At a $10 CPM, $1,000 buys approximately 100,000 impressions." },
  ],
  relatedCalculators: ["ctr", "cpc", "facebook-ads-cost", "adsense-revenue"],
  relatedArticles: [
    { href: "/blog/how-to-start-an-online-store-complete-guide", label: "Starting an Online Store in 2026", description: "Use media cost calculations within a full ecommerce funnel." },
  ],
  disclaimer: "CPM scenarios are not delivery guarantees. Impression definitions, auction competition and inventory quality vary across platforms and placements.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
} satisfies CalculatorDefinition;

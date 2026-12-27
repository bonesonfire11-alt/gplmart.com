import type { CalculatorDefinition } from "../types";
import { countInput, percentInput } from "./shared";

export const conversionRateCalculator = {
  id: "conversion-rate",
  slug: "conversion-rate",
  category: "marketing",
  title: "Conversion Rate Calculator",
  shortTitle: "Conversion rate",
  h1: "Conversion Rate Calculator",
  description:
    "Free conversion rate calculator. Calculate conversion rate from conversions and visitors, conversions needed for a target rate, or visitors needed for a conversion goal.",
  keywords: ["conversion rate calculator", "website conversion rate calculator", "landing page conversion rate", "cvr calculator"],
  icon: "target",
  popular: true,
  inputs: [
    {
      id: "mode",
      type: "select",
      label: "Calculation mode",
      defaultValue: "rate",
      help: "Calculate a rate, the conversions required for a target, or the traffic required for a goal.",
      options: [
        { value: "rate", label: "Calculate conversion rate" },
        { value: "conversions-needed", label: "Conversions needed for target rate" },
        { value: "visitors-needed", label: "Visitors needed for conversion goal" },
      ],
    },
    countInput("conversions", "Conversions", "72", "Completed purchases, leads or other counted conversion actions.", {
      visibleWhen: { inputId: "mode", equals: "rate" },
    }),
    countInput("visitors", "Visitors or sessions", "2400", "The denominator used for the rate. Keep users, sessions and ad clicks distinct.", {
      visibleWhen: { inputId: "mode", equals: ["rate", "conversions-needed"] },
    }),
    countInput("conversionGoal", "Conversion goal", "100", "Number of conversions you want to generate.", {
      visibleWhen: { inputId: "mode", equals: "visitors-needed" },
    }),
    percentInput("targetRatePct", "Target conversion rate", "3", "Target or expected conversion rate for planning modes.", {
      visibleWhen: { inputId: "mode", equals: ["conversions-needed", "visitors-needed"] },
    }),
  ],
  exampleValues: { mode: "rate", conversions: "72", visitors: "2400", conversionGoal: "100", targetRatePct: "3" },
  formula: "Conversion rate = conversions ÷ visitors or sessions × 100",
  formulaExplanation:
    "Conversion rate is a ratio between completed actions and the chosen traffic denominator. Reverse modes divide or multiply by that same rate to estimate required traffic or conversions.",
  workedExample: {
    title: "Example: 72 conversions from 2,400 sessions",
    steps: ["Divide conversions by sessions: 72 ÷ 2,400 = 0.03.", "Convert to a percentage: 0.03 × 100 = 3%.", "At the same rate, 100 conversions would require about 3,333 sessions."],
    result: "The conversion rate is 3%, equivalent to three conversions per 100 sessions under a consistent denominator.",
  },
  content: [
    {
      heading: "The denominator matters",
      paragraphs: [
        "A conversion rate is not meaningful until you know what it divides by. Sessions, unique users, ad clicks, product-page views and checkout starts produce different numbers. Comparing a session-based rate with a click-based rate can make performance look better or worse without any real change.",
        "Choose the denominator that matches the decision. Landing-page optimization often uses sessions or users, while paid-media efficiency may use ad clicks because media cost is driven by clicks.",
      ],
    },
    {
      heading: "Why small samples mislead",
      paragraphs: [
        "Three conversions from ten visitors is 30%, but that does not mean the true long-run rate is 30%. Small samples are noisy, and a few conversions can move the percentage dramatically. Use the result as a measurement, not proof that the next hundred visitors will behave the same way.",
        "The reverse modes are averages. If conversion rate falls, required traffic rises quickly because the relationship is inverse. Build conservative scenarios before committing budget or inventory to a traffic target.",
      ],
    },
    {
      heading: "Keep conversion actions distinct",
      paragraphs: [
        "A purchase, lead, signup, phone call and page-view event should not be blended unless you intentionally model total actions. Blended conversion rates can hide the difference between valuable customers and low-value micro-conversions.",
        "If a platform counts multiple conversion actions per interaction, the rate can exceed 100%. The calculator permits that outcome because it may accurately reflect the reporting definition, even though it is not a unique-customer conversion rate.",
      ],
    },
  ],
  faq: [
    { question: "How do you calculate conversion rate?", answer: "Divide conversions by visitors, sessions or clicks, then multiply by 100. Always state which denominator you used." },
    { question: "Can conversion rate be over 100%?", answer: "Yes if multiple conversion actions are counted per visitor or click. It cannot exceed 100% when measuring unique visitors who each convert at most once." },
    { question: "What is a good conversion rate?", answer: "It depends on traffic intent, offer, price, device, industry and conversion definition. A benchmark is useful only when those conditions are comparable." },
    { question: "How many visitors do I need for 100 conversions?", answer: "Divide 100 by the expected conversion rate as a decimal. At 3%, you need about 3,333 visitors or sessions on average." },
  ],
  relatedCalculators: ["ctr", "cpc", "cpa", "google-ads-roi"],
  relatedArticles: [
    { href: "/blog/how-to-start-an-online-store-complete-guide", label: "Starting an Online Store in 2026", description: "Connect conversion performance with store economics before scaling traffic." },
    { href: "/blog/best-web-hosting-tested-and-ranked", label: "Best Web Hosting in 2026", description: "Fast, reliable pages support better conversion measurement and user experience." },
  ],
  disclaimer: "The calculator performs ratio math only. It does not provide statistical confidence intervals or prove causation between page changes and conversion movement.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
} satisfies CalculatorDefinition;

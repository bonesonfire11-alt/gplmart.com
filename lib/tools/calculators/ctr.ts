import type { CalculatorDefinition } from "../types";
import { countInput, percentInput } from "./shared";

export const ctrCalculator = {
  id: "ctr",
  slug: "ctr",
  category: "marketing",
  title: "CTR Calculator",
  shortTitle: "CTR",
  h1: "CTR Calculator",
  description:
    "Free click-through rate calculator. Calculate CTR from clicks and impressions, clicks needed for a target CTR, or impressions needed for a click goal.",
  keywords: ["ctr calculator", "click through rate calculator", "ad ctr calculator", "impressions to clicks calculator"],
  icon: "trending-up",
  inputs: [
    {
      id: "mode",
      type: "select",
      label: "Calculation mode",
      defaultValue: "rate",
      help: "Calculate CTR or reverse-plan clicks and impressions.",
      options: [
        { value: "rate", label: "Calculate CTR" },
        { value: "clicks-needed", label: "Clicks needed for target CTR" },
        { value: "impressions-needed", label: "Impressions needed for click goal" },
      ],
    },
    countInput("clicks", "Clicks", "120", "Clicks using the same definition as the platform report.", {
      visibleWhen: { inputId: "mode", equals: ["rate", "impressions-needed"] },
    }),
    countInput("impressions", "Impressions", "12500", "Number of times the ad, result or creative was shown.", {
      visibleWhen: { inputId: "mode", equals: ["rate", "clicks-needed"] },
    }),
    percentInput("targetCtrPct", "Target CTR", "1.5", "Target or expected CTR used in reverse-planning modes.", {
      visibleWhen: { inputId: "mode", equals: ["clicks-needed", "impressions-needed"] },
    }),
  ],
  exampleValues: { mode: "rate", clicks: "120", impressions: "12500", targetCtrPct: "1.5" },
  formula: "CTR = clicks ÷ impressions × 100",
  formulaExplanation:
    "CTR measures how often an impression produced a click. Reverse modes multiply impressions by a target CTR or divide a click goal by expected CTR.",
  workedExample: {
    title: "Example: 120 clicks from 12,500 impressions",
    steps: ["Divide clicks by impressions: 120 ÷ 12,500 = 0.0096.", "Convert to percentage: 0.0096 × 100 = 0.96%.", "That is about 9.6 clicks per 1,000 impressions."],
    result: "The CTR is 0.96% under the click and impression definitions supplied.",
  },
  content: [
    {
      heading: "Use the right click definition",
      paragraphs: [
        "Advertising platforms can report several kinds of clicks. Link clicks measure traffic intent, while all clicks can include likes, comments, profile taps and expansion actions. Search ads, social ads and email campaigns may therefore report CTR values that are not directly comparable.",
        "Before comparing campaigns, confirm whether impressions are served, viewable or unique reach, and whether clicks are unique people or total click events. CTR is a ratio of definitions as much as a ratio of counts.",
      ],
    },
    {
      heading: "CTR is a diagnostic, not a business outcome",
      paragraphs: [
        "A high CTR can indicate relevant creative, but it can also reflect clickbait or accidental clicks. A lower CTR can still produce better cost per acquisition if the traffic is more qualified. Treat CTR as one stage in the funnel rather than a success target by itself.",
        "When CTR rises while conversion rate falls, the campaign may be attracting curiosity rather than purchase intent. Pair this tool with conversion rate and CPA calculations before changing budget.",
      ],
    },
    {
      heading: "Reverse CTR planning",
      paragraphs: [
        "The reverse modes are useful for volume planning. If you know expected CTR and a click target, the required impressions are clicks divided by CTR. Because CTR is in the denominator, small declines can require substantially more impressions.",
        "The estimate assumes average CTR stays constant. Frequency, audience saturation, creative fatigue and placement mix often prevent that from being true as delivery scales.",
      ],
    },
  ],
  faq: [
    { question: "How do you calculate CTR?", answer: "Divide clicks by impressions and multiply by 100. For example, 50 clicks from 5,000 impressions is a 1% CTR." },
    { question: "What is the difference between link CTR and all CTR?", answer: "Link CTR counts clicks intended to open the destination. All CTR can include engagement actions that never leave the platform, so it is usually higher and less useful for traffic planning." },
    { question: "Is higher CTR always better?", answer: "No. CTR should be evaluated with conversion rate, cost and result quality. Highly clickable creative can attract the wrong audience." },
    { question: "How many impressions do I need for 1,000 clicks?", answer: "Divide 1,000 by expected CTR as a decimal. At a 2% CTR, the average requirement is 50,000 impressions." },
  ],
  relatedCalculators: ["cpm", "cpc", "conversion-rate", "facebook-ads-cost"],
  relatedArticles: [
    { href: "/blog/best-web-hosting-tested-and-ranked", label: "Best Web Hosting in 2026", description: "Landing-page reliability matters after the click is won." },
    { href: "/blog/how-to-start-an-online-store-complete-guide", label: "Starting an Online Store in 2026", description: "Use traffic metrics alongside conversion and profit calculations." },
  ],
  disclaimer: "CTR definitions differ across platforms and placements. This tool performs arithmetic but does not benchmark creative quality or predict delivery.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
} satisfies CalculatorDefinition;

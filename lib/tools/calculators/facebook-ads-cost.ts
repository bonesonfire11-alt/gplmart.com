import type { CalculatorDefinition } from "../types";
import { currencyInput, moneyInput, percentInput } from "./shared";

export const facebookAdsCostCalculator = {
  id: "facebook-ads-cost",
  slug: "facebook-ads-cost",
  category: "marketing",
  title: "Facebook Ads Cost Calculator",
  shortTitle: "Facebook Ads cost",
  h1: "Facebook Ads Cost Calculator",
  description:
    "Free Facebook Ads cost calculator. Estimate impressions, clicks, CPC, conversions and cost per result from budget, CPM, CTR and landing-page conversion rate.",
  keywords: ["facebook ads cost calculator", "meta ads cost calculator", "facebook cpm calculator", "facebook cost per result calculator"],
  icon: "megaphone",
  inputs: [
    currencyInput(),
    moneyInput("budget", "Campaign budget", "1500", "Budget or spend used for the scenario."),
    moneyInput("cpm", "CPM", "12", "Cost per 1,000 impressions. Use your own campaign or account benchmark, not a universal average."),
    percentInput("ctrPct", "Click-through rate", "1.8", "Clicks divided by impressions. Use link clicks when modeling landing-page traffic."),
    percentInput("conversionRatePct", "Landing-page conversion rate", "3.5", "Results divided by clicks, using the same result definition as your campaign."),
  ],
  exampleValues: { currency: "USD", budget: "1500", cpm: "12", ctrPct: "1.8", conversionRatePct: "3.5" },
  formula: "Impressions = budget ÷ CPM × 1,000; clicks = impressions × CTR; cost per result = budget ÷ (clicks × conversion rate)",
  formulaExplanation:
    "The calculator chains delivery and performance assumptions: budget buys impressions, impressions produce clicks, and clicks produce results. Because every layer is estimated, small changes in CPM, CTR or conversion rate can compound into a large change in cost per result.",
  workedExample: {
    title: "Example: $1,500 budget, $12 CPM, 1.8% CTR and 3.5% conversion rate",
    steps: ["Estimated impressions are $1,500 ÷ $12 × 1,000 = 125,000.", "Estimated clicks are 125,000 × 1.8% = 2,250.", "Estimated results are 2,250 × 3.5% = 78.75.", "Estimated cost per result is $1,500 ÷ 78.75."],
    result: "The model estimates about 2,250 clicks, 78.75 results and a cost per result near $19.05 under these assumptions.",
  },
  content: [
    {
      heading: "Why Facebook cost estimates are scenarios",
      paragraphs: [
        "Meta delivery is auction-based. CPM changes with audience, placement, seasonality, competition, creative quality and optimization events. A calculator cannot know tomorrow's auction price, so the useful question is how sensitive your result cost is to plausible CPM and CTR changes.",
        "Use your own account benchmarks rather than copied industry averages. A broad retargeting campaign, cold prospecting campaign and lead form campaign can have completely different cost structures even inside the same account.",
      ],
    },
    {
      heading: "Choose the correct result definition",
      paragraphs: [
        "Cost per result can mean purchase, lead, registration, landing-page view or another optimization event. The conversion-rate input must describe the same result. If the campaign optimizes for leads but you enter purchase conversion rate, the output will understate cost per lead or overstate purchase volume.",
        "For traffic quality, use link clicks rather than all clicks where possible. Reactions, comments, profile taps and video interactions can inflate all-click CTR without producing website visitors.",
      ],
    },
    {
      heading: "Use the CPM sensitivity table",
      paragraphs: [
        "The table holds budget, CTR and conversion rate constant while changing CPM. It shows why cheap impressions are not automatically efficient: a lower CPM only helps if click quality and conversion rate survive the broader or different inventory.",
        "For a complete economic decision, compare estimated cost per result with maximum allowable CPA or break-even ROAS. Cost alone does not indicate whether the result is profitable.",
      ],
    },
  ],
  faq: [
    { question: "How much do Facebook ads cost?", answer: "There is no universal cost. Meta uses an auction, so CPM, CPC and cost per result vary by audience, creative, objective, placement, competition and season. Use your account data as the baseline." },
    { question: "How do you calculate Facebook CPC?", answer: "Divide spend by clicks. This calculator estimates clicks from CPM and CTR first, then derives CPC from budget divided by estimated clicks." },
    { question: "Is a low CPM always good?", answer: "No. Cheap impressions can come from low-quality placements or broad audiences that click and convert poorly. Evaluate cost per meaningful result, not CPM alone." },
    { question: "Does this connect to Meta Ads Manager?", answer: "No. It is a private client-side planning calculator. Enter exported or reported campaign values." },
  ],
  relatedCalculators: ["cpm", "ctr", "conversion-rate", "cpa"],
  relatedArticles: [
    { href: "/blog/how-to-start-an-online-store-complete-guide", label: "Starting an Online Store in 2026", description: "Plan paid social acquisition alongside store margins and fulfillment." },
  ],
  references: [{ href: "https://www.facebook.com/business/help", label: "Meta Business Help Center" }],
  disclaimer: "This is not a Meta auction forecast. Delivery, learning, attribution and cost per result can differ materially from scenario inputs.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
} satisfies CalculatorDefinition;

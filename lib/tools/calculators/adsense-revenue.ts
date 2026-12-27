import type { CalculatorDefinition } from "../types";
import { countInput, currencyInput, moneyInput, percentInput } from "./shared";

export const adsenseRevenueCalculator = {
  id: "adsense-revenue",
  slug: "adsense-revenue",
  category: "marketing",
  title: "AdSense Revenue Calculator",
  shortTitle: "AdSense revenue",
  h1: "AdSense Revenue Calculator",
  description:
    "Free AdSense revenue calculator. Estimate daily and monthly ad revenue, page RPM, ad RPM and clicks from pageviews, ad density, viewability, CTR and CPC assumptions.",
  keywords: ["adsense revenue calculator", "adsense earnings calculator", "page rpm calculator", "website ad revenue calculator"],
  icon: "bar-chart",
  inputs: [
    currencyInput(),
    countInput("pageviewsPerDay", "Pageviews per day", "12000", "Monetized pageviews per day, not necessarily total sessions or users."),
    {
      id: "adsPerPage",
      type: "number",
      label: "Ads per page",
      help: "Average number of ad units or impressions opportunities per page.",
      defaultValue: "3",
      min: 0,
      step: 0.1,
      inputMode: "decimal",
    },
    percentInput("viewabilityPct", "Viewability rate", "70", "Share of ad impressions that become viewable. Policy and measurement definitions matter."),
    percentInput("ctrPct", "Ad click-through rate", "0.8", "Clicks divided by viewable ad impressions in this simplified model."),
    moneyInput("cpc", "Average CPC", "0.22", "Average revenue per valid click before any account adjustments."),
    countInput("daysPerMonth", "Days per month", "30", "Number of days used to convert daily estimates into a monthly figure.", { step: 1 }),
  ],
  exampleValues: { currency: "USD", pageviewsPerDay: "12000", adsPerPage: "3", viewabilityPct: "70", ctrPct: "0.8", cpc: "0.22", daysPerMonth: "30" },
  formula: "Revenue = pageviews × ads per page × viewability × ad CTR × CPC × days",
  formulaExplanation:
    "The model estimates viewable ad impressions first, then valid clicks and revenue. Page RPM normalizes revenue per 1,000 pageviews, while ad RPM normalizes it per 1,000 viewable ad impressions.",
  workedExample: {
    title: "Example: 12,000 daily pageviews, three ads per page and 70% viewability",
    steps: ["Viewable ad impressions are 12,000 × 3 × 70% = 25,200 per day.", "At a 0.8% CTR, estimated clicks are 201.6 per day.", "At $0.22 CPC, estimated daily revenue is about $44.35.", "Over 30 days, the simplified estimate is about $1,330.56 before deductions or adjustments."],
    result: "The estimate is a scenario, not an AdSense earnings prediction or guarantee.",
  },
  content: [
    {
      heading: "Why AdSense estimates are unreliable by design",
      paragraphs: [
        "Ad revenue is produced by advertiser auctions, geography, device mix, seasonality, niche, ad placement, viewability and user behavior. Small input changes compound because pageviews, ad count, CTR and CPC multiply together.",
        "The calculator is useful for understanding the mechanics and comparing scenarios, not for predicting income. Real AdSense reports can also include invalid-traffic deductions, policy adjustments and revenue-share effects that are impossible to infer from pageviews alone.",
      ],
    },
    {
      heading: "Page RPM and ad RPM answer different questions",
      paragraphs: [
        "Page RPM measures estimated revenue per 1,000 pageviews, making it useful for comparing content or traffic quality. Ad RPM measures revenue per 1,000 viewable ad impressions, making it more sensitive to ad auction and click performance.",
        "Adding more ad units can increase impressions while lowering user experience, viewability or CPC. A higher ad count is therefore not a guaranteed revenue increase, and it can create policy or retention problems.",
      ],
    },
    {
      heading: "Use conservative assumptions",
      paragraphs: [
        "Do not copy a high CPC screenshot from another niche and apply it to your traffic. Geography and intent can change CPC by an order of magnitude. Viewability and CTR also depend on layout, audience and ad relevance.",
        "Test low, base and high cases rather than anchoring on a single monthly number. The sensitivity table changes CTR while holding other assumptions fixed so you can see how fragile the estimate is.",
      ],
    },
  ],
  faq: [
    { question: "How is AdSense revenue estimated?", answer: "A simplified model multiplies pageviews, ads per page, viewability, click-through rate and CPC. Real earnings depend on auctions, geography, invalid traffic and account adjustments." },
    { question: "What is page RPM?", answer: "Page RPM is revenue per 1,000 pageviews. It is calculated as estimated revenue divided by pageviews, multiplied by 1,000." },
    { question: "Can this calculator guarantee AdSense earnings?", answer: "No. It is a private scenario model. Google does not publish a universal CPC or earnings rate that applies to every website." },
    { question: "Does adding more ads always increase revenue?", answer: "No. More ads can reduce viewability, user trust, page performance or click quality. Policy-compliant placement and user experience matter." },
  ],
  relatedCalculators: ["cpm", "ctr", "cpc", "conversion-rate"],
  relatedArticles: [
    { href: "/blog/best-web-hosting-tested-and-ranked", label: "Best Web Hosting in 2026", description: "Page performance affects user experience and monetization quality." },
  ],
  references: [{ href: "https://support.google.com/adsense/", label: "Google AdSense Help Center" }],
  disclaimer: "This calculator does not use or predict Google AdSense account data. Revenue depends on auctions, geography, viewability, invalid traffic filtering, policy compliance and account-specific factors.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
} satisfies CalculatorDefinition;

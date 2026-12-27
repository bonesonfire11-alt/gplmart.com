import type { CalculatorDefinition } from "../types";
import { currencyInput, moneyInput, percentInput } from "./shared";

export const googleAdsRoiCalculator = {
  id: "google-ads-roi",
  slug: "google-ads-roi",
  category: "marketing",
  title: "Google Ads ROI Calculator",
  shortTitle: "Google Ads ROI",
  h1: "Google Ads ROI Calculator",
  description:
    "Free Google Ads ROI calculator. Estimate conversions, CPA, revenue, ROAS and profit-based ROI from spend, CPC, conversion rate, order value and gross margin.",
  keywords: ["google ads roi calculator", "google ads profit calculator", "adwords roi calculator", "google ads roas calculator"],
  icon: "megaphone",
  popular: true,
  inputs: [
    currencyInput(),
    moneyInput("adSpend", "Ad spend", "2000", "Campaign spend for the selected period."),
    moneyInput("averageCpc", "Average CPC", "1.80", "Average cost per click over the same period."),
    percentInput("conversionRatePct", "Landing-page conversion rate", "4", "Conversions divided by ad clicks, using your chosen conversion action."),
    moneyInput("averageOrderValue", "Average order value", "95", "Average revenue per tracked conversion."),
    percentInput("grossMarginPct", "Gross margin before ads", "42", "Revenue percentage left after direct product, fulfillment and payment costs before advertising."),
  ],
  exampleValues: { currency: "USD", adSpend: "2000", averageCpc: "1.80", conversionRatePct: "4", averageOrderValue: "95", grossMarginPct: "42" },
  formula: "ROI = (attributed revenue × gross margin − ad spend) ÷ ad spend × 100; ROAS = attributed revenue ÷ ad spend",
  formulaExplanation:
    "The model estimates clicks from spend and CPC, conversions from clicks and conversion rate, and revenue from conversions and order value. ROI then subtracts ad spend from gross profit. ROAS is shown separately because it is a revenue ratio, not profit return.",
  workedExample: {
    title: "Example: $2,000 spend at $1.80 CPC and 4% conversion rate",
    steps: ["Estimated clicks are $2,000 ÷ $1.80 = 1,111.", "Estimated conversions are 1,111 × 4% = 44.4.", "Attributed revenue is 44.4 × $95.", "Gross profit uses the 42% margin, then $2,000 ad spend is subtracted for ROI."],
    result: "The output separates ROAS from profit-based ROI and shows the conversion-rate sensitivity of the estimate.",
  },
  content: [
    {
      heading: "ROI and ROAS answer different questions",
      paragraphs: [
        "ROAS asks how much attributed revenue was generated per unit of ad spend. ROI asks whether the gross profit from that revenue exceeded the ad spend. A campaign can report strong ROAS while losing money if margins are thin.",
        "Google Ads reports conversion value and cost, but it does not know your product cost, fulfillment cost or overhead unless you import or calculate that information elsewhere. This calculator supplies that missing margin layer transparently.",
      ],
    },
    {
      heading: "Keep attribution consistent",
      paragraphs: [
        "Use spend, CPC, conversion rate and conversion value for the same campaign, conversion action, attribution model and period. Mixing last-click revenue with data-driven attribution cost or combining multiple conversion actions can make the output meaningless.",
        "The conversion-rate input should be conversions divided by ad clicks, not sessions or impressions. If Google imports store purchases, phone calls and page-view goals together, the average value and conversion rate may not describe one coherent economic event.",
      ],
    },
    {
      heading: "What this estimate does not include",
      paragraphs: [
        "The ROI figure uses gross margin. It does not deduct agency fees, creative production, salaries, software, overhead, taxes or lifetime-value changes. Include those costs in a separate business-level analysis rather than pretending they are part of campaign ROAS.",
        "The sensitivity table is a scenario model, not a forecast. Conversion rate can change with query mix, audience, seasonality, landing-page speed, offer strength and competitor pressure.",
      ],
    },
  ],
  faq: [
    { question: "What is a good Google Ads ROI?", answer: "There is no universal good ROI. The required return depends on gross margin, overhead, growth goals, cash flow and whether revenue is incremental or would have occurred anyway." },
    { question: "Is Google Ads ROI the same as ROAS?", answer: "No. ROAS divides attributed revenue by ad spend. ROI subtracts costs and expresses profit relative to spend. This calculator shows both explicitly." },
    { question: "Can ROI be negative when ROAS is above 1?", answer: "Yes. If gross margin is low, even revenue greater than ad spend can produce negative profit after product and fulfillment costs." },
    { question: "Does this calculator use live Google Ads data?", answer: "No. It is a client-side scenario calculator. Enter exported or reported values from Google Ads and your store analytics." },
  ],
  relatedCalculators: ["roas", "break-even-roas", "cpc", "cpa"],
  relatedArticles: [
    { href: "/blog/how-to-start-an-online-store-complete-guide", label: "Starting an Online Store in 2026", description: "Tie paid acquisition decisions back to realistic store economics." },
  ],
  references: [{ href: "https://support.google.com/google-ads/", label: "Google Ads Help Center" }],
  disclaimer: "This is a scenario model, not a Google forecast. Attribution, conversion definitions, margin and incrementality affect whether apparent ROI represents real business value.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
} satisfies CalculatorDefinition;

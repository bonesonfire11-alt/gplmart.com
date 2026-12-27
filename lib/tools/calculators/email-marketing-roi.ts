import type { CalculatorDefinition } from "../types";
import { countInput, currencyInput, moneyInput, percentInput } from "./shared";

export const emailMarketingRoiCalculator = {
  id: "email-marketing-roi",
  slug: "email-marketing-roi",
  category: "marketing",
  title: "Email Marketing ROI Calculator",
  shortTitle: "Email ROI",
  h1: "Email Marketing ROI Calculator",
  description:
    "Free email marketing ROI calculator. Estimate email-attributed orders, revenue, profit after email cost, ROI, revenue-to-cost ratio and revenue per subscriber.",
  keywords: ["email marketing roi calculator", "email roi calculator", "email campaign revenue calculator", "email marketing revenue per subscriber"],
  icon: "megaphone",
  inputs: [
    currencyInput(),
    countInput("subscribers", "Subscribers per send", "18000", "Deliverable subscribers used for each campaign or automation send."),
    countInput("sendsPerMonth", "Sends per month", "8", "Number of campaign or automation sends in the month.", { step: 1 }),
    percentInput("openRatePct", "Open rate", "38", "Estimated opens divided by delivered emails. Privacy features can distort this metric."),
    percentInput("clickRatePct", "Click rate", "3", "Clicks divided by delivered emails in this model, not click-to-open rate."),
    percentInput("conversionRatePct", "Click-to-order conversion rate", "4", "Orders divided by email clicks."),
    moneyInput("averageOrderValue", "Average order value", "82", "Attributed revenue per email-driven order."),
    moneyInput("monthlyCost", "Monthly email cost", "450", "Email platform, creative, copywriting and directly allocated cost."),
    percentInput("grossMarginPct", "Gross margin", "48", "Revenue percentage left after direct product, fulfillment and payment costs."),
  ],
  exampleValues: { currency: "USD", subscribers: "18000", sendsPerMonth: "8", openRatePct: "38", clickRatePct: "3", conversionRatePct: "4", averageOrderValue: "82", monthlyCost: "450", grossMarginPct: "48" },
  formula: "ROI = (orders × order value × gross margin − email cost) ÷ email cost × 100",
  formulaExplanation:
    "The model estimates delivered emails, clicks and orders, then converts orders to revenue and gross profit. ROI subtracts email cost from gross profit. Revenue-to-cost ratio is shown separately because it is not profit ROI.",
  workedExample: {
    title: "Example: 18,000 subscribers and eight monthly sends",
    steps: ["Total emails are 18,000 × 8 = 144,000.", "At a 3% click rate, estimated clicks are 4,320.", "At a 4% click-to-order conversion rate, estimated orders are 172.8.", "Revenue, gross profit and ROI are then calculated from order value, margin and monthly cost."],
    result: "The output separates attributed revenue from profit after direct costs and email expense.",
  },
  content: [
    {
      heading: "Email ROI is not revenue divided by platform cost",
      paragraphs: [
        "A common email benchmark divides attributed revenue by platform cost and calls it ROI. That ratio can look spectacular while ignoring product cost, fulfillment, discounts, creative labor and copywriting. This calculator uses gross margin before subtracting email cost so revenue and profit remain distinct.",
        "The revenue-to-cost ratio is still shown because it can be useful for directional comparisons, but it is labeled separately. It is not equivalent to profit ROI or ROAS in paid media.",
      ],
    },
    {
      heading: "Attribution is the hard part",
      paragraphs: [
        "Email often assists purchases that would have happened anyway or that are also credited to search, social and direct traffic. A last-click email order count can overstate incremental revenue, while strict first-touch models can understate email's retention role.",
        "Use a consistent attribution window and avoid counting the same order in multiple channels. For strategic decisions, compare the model with holdout tests, cohort behavior or incrementality analysis rather than relying only on platform attribution.",
      ],
    },
    {
      heading: "Why open rate is included but not central",
      paragraphs: [
        "Open rate is useful for deliverability and engagement diagnostics, but privacy features and image preloading can distort it. Orders are modeled from click rate and click conversion rate because clicks are closer to site behavior.",
        "If your click rate is reported as click-to-open rather than clicks divided by delivered emails, convert it first. Using click-to-open directly in this model will overstate clicks and revenue.",
      ],
    },
  ],
  faq: [
    { question: "How do you calculate email marketing ROI?", answer: "Estimate attributed gross profit, subtract email cost, then divide the result by email cost and multiply by 100. This differs from simply dividing attributed revenue by platform cost." },
    { question: "Is email revenue-to-cost ratio the same as ROI?", answer: "No. Revenue-to-cost ignores product and fulfillment cost. ROI in this calculator uses gross profit minus email cost relative to email cost." },
    { question: "Should click rate be click-to-open rate?", answer: "No. This model uses clicks divided by delivered emails because subscriber volume and sends determine total click opportunities." },
    { question: "Does attributed email revenue prove incremental profit?", answer: "No. Attribution does not prove the orders would not have happened without email. Use controlled tests or cohort analysis for incrementality questions." },
  ],
  relatedCalculators: ["conversion-rate", "ctr", "google-ads-roi", "customer-lifetime-value"],
  relatedArticles: [
    { href: "/blog/how-to-start-an-online-store-complete-guide", label: "Starting an Online Store in 2026", description: "Evaluate email acquisition and retention costs within a complete store funnel." },
  ],
  disclaimer: "Email attribution and open tracking are imperfect. This scenario calculator does not measure incrementality, deliverability, spam placement or privacy-related tracking distortion.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
} satisfies CalculatorDefinition;

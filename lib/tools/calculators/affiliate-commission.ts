import type { CalculatorDefinition } from "../types";
import { countInput, currencyInput, moneyInput, percentInput } from "./shared";

export const affiliateCommissionCalculator = {
  id: "affiliate-commission",
  slug: "affiliate-commission",
  category: "business",
  title: "Affiliate Commission Calculator",
  shortTitle: "Affiliate commission",
  h1: "Affiliate Commission Calculator",
  description:
    "Free affiliate commission calculator. Calculate fixed, percentage or recurring commissions, total payout, effective commission rate and merchant net per sale.",
  keywords: ["affiliate commission calculator", "recurring affiliate commission calculator", "affiliate payout calculator", "commission rate calculator"],
  icon: "dollar",
  inputs: [
    {
      id: "mode",
      type: "select",
      label: "Commission structure",
      defaultValue: "percentage",
      help: "Choose one-time percentage, fixed bounty or recurring percentage commission.",
      options: [
        { value: "percentage", label: "Percentage per sale" },
        { value: "fixed", label: "Fixed amount per sale" },
        { value: "recurring-percentage", label: "Recurring percentage" },
      ],
    },
    currencyInput(),
    moneyInput("saleAmount", "Sale amount", "120", "Order amount or monthly recurring sale amount used as the commission base."),
    countInput("salesCount", "Sales or referrals", "25", "Number of conversions or referred customers included in the scenario."),
    percentInput("commissionRatePct", "Commission rate", "30", "Percentage commission. Hidden in fixed mode because the fixed amount is used instead.", {
      visibleWhen: { inputId: "mode", equals: ["percentage", "recurring-percentage"] },
    }),
    moneyInput("fixedCommission", "Fixed commission per sale", "35", "Currency amount paid for each conversion in fixed mode.", {
      visibleWhen: { inputId: "mode", equals: "fixed" },
    }),
    countInput("recurringMonths", "Recurring months", "8", "Number of monthly payments expected per recurring customer.", {
      visibleWhen: { inputId: "mode", equals: "recurring-percentage" },
    }),
  ],
  exampleValues: { mode: "percentage", currency: "USD", saleAmount: "120", salesCount: "25", commissionRatePct: "30", fixedCommission: "35", recurringMonths: "8" },
  formula: "Commission = sale amount × commission rate × sales; recurring commission multiplies monthly commission by recurring months",
  formulaExplanation:
    "Percentage mode applies the rate to each sale. Fixed mode uses a flat amount regardless of sale value. Recurring mode multiplies monthly commission by the entered number of recurring months before multiplying by customer count.",
  workedExample: {
    title: "Example: 25 sales of $120 at a 30% commission",
    steps: ["Commission per sale is $120 × 30% = $36.", "Total commission is $36 × 25 = $900.", "Merchant net per sale before other costs is $120 − $36 = $84.", "The effective commission rate is 30% because the program is purely percentage-based."],
    result: "The affiliate payout is $900 across 25 sales, with $36 paid on each $120 sale.",
  },
  content: [
    {
      heading: "Check the commission base before comparing programs",
      paragraphs: [
        "Two programs advertising the same percentage can pay different amounts if one calculates commission on pre-tax revenue and the other uses post-tax revenue, excludes shipping, or deducts discounts first. The sale amount input should be the commissionable base defined by the program.",
        "Refunds, chargebacks, coupon redemptions, self-referrals and attribution windows can also change whether a payout survives. This calculator performs the math for a valid sale and does not model program approval or reversal rules.",
      ],
    },
    {
      heading: "Recurring commission is duration-sensitive",
      paragraphs: [
        "Recurring affiliate payouts depend on retention. Eight months of commission is very different from a customer canceling after one month. The recurring-months input should be a conservative expected paid duration, not the maximum theoretical subscription length.",
        "For subscription businesses, compare affiliate cost with customer lifetime value and gross margin. A generous recurring commission can be rational for durable customers and destructive when churn is high.",
      ],
    },
    {
      heading: "Merchant net is not merchant profit",
      paragraphs: [
        "Merchant net per sale subtracts only affiliate commission. Product cost, payment processing, fulfillment, support, software, taxes and overhead still remain. Use the number as one layer in unit economics rather than as profit.",
        "The comparison table shows how different percentage rates affect payout and merchant net while holding sale amount and volume constant. It is useful when designing a program or deciding whether a referral offer is economically realistic.",
      ],
    },
  ],
  faq: [
    { question: "How do you calculate affiliate commission?", answer: "Multiply the commissionable sale amount by the commission rate, or use the fixed amount for fixed-bounty programs. Multiply by the number of valid sales for total payout." },
    { question: "How does recurring affiliate commission work?", answer: "The affiliate earns a percentage of each recurring payment for a defined period or for as long as program terms allow. This calculator multiplies monthly commission by the recurring-month input." },
    { question: "Is commission calculated before or after tax?", answer: "It depends on the program. Enter the exact commissionable base rather than assuming tax, shipping or discounts are included." },
    { question: "Can fixed commission have a high effective rate?", answer: "Yes. A fixed bounty divided by a small sale amount can represent a very high percentage, which is why the calculator shows effective commission rate." },
  ],
  relatedCalculators: ["customer-lifetime-value", "customer-acquisition-cost", "profit-margin", "sales-tax"],
  relatedArticles: [
    { href: "/blog/how-to-start-an-online-store-complete-guide", label: "Starting an Online Store in 2026", description: "Useful when designing referral acquisition within broader store economics." },
  ],
  disclaimer: "Affiliate program terms, attribution, reversals, tax treatment and commission bases vary. This calculator does not determine whether a referral qualifies for payment.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
} satisfies CalculatorDefinition;

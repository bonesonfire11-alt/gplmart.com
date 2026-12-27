import type { CalculatorDefinition } from "../types";
import { currencyInput, moneyInput, percentInput } from "./shared";

export const freelanceHourlyRateCalculator = {
  id: "freelance-hourly-rate",
  slug: "freelance-hourly-rate",
  category: "business",
  title: "Freelance Hourly Rate Calculator",
  shortTitle: "Freelance rate",
  h1: "Freelance Hourly Rate Calculator",
  description:
    "Free freelance hourly rate calculator. Calculate the hourly and day rate needed to cover income goals, taxes, expenses, unpaid time and a profit buffer.",
  keywords: ["freelance hourly rate calculator", "consulting rate calculator", "contractor hourly rate calculator", "freelance day rate calculator"],
  icon: "calculator",
  popular: true,
  inputs: [
    currencyInput(),
    moneyInput("desiredAnnualIncome", "Desired annual income after tax reserve", "85000", "The amount you want available after setting aside the entered tax percentage. This is a planning model, not payroll or tax advice."),
    moneyInput("annualBusinessExpenses", "Annual business expenses", "9000", "Software, hardware, insurance, coworking, marketing and other deductible business costs."),
    percentInput("taxReservePct", "Tax reserve percentage", "25", "Percentage of gross income target reserved for taxes. Enter a rate appropriate to your situation."),
    {
      id: "billableHoursPerWeek",
      type: "number",
      label: "Billable hours per week",
      help: "Hours you can realistically invoice, not total working hours.",
      defaultValue: "24",
      min: 0,
      step: 0.5,
      inputMode: "decimal",
    },
    {
      id: "workingWeeksPerYear",
      type: "number",
      label: "Working weeks per year",
      help: "Weeks available after vacation, illness and planned time off.",
      defaultValue: "46",
      min: 0,
      max: 52,
      step: 0.5,
      inputMode: "decimal",
    },
    percentInput("profitBufferPct", "Profit or risk buffer", "15", "Extra margin for slow months, late payments, unexpected costs and business profit."),
  ],
  exampleValues: { currency: "USD", desiredAnnualIncome: "85000", annualBusinessExpenses: "9000", taxReservePct: "25", billableHoursPerWeek: "24", workingWeeksPerYear: "46", profitBufferPct: "15" },
  formula: "Hourly rate = ((desired income ÷ (1 − tax reserve) + expenses) × (1 + buffer)) ÷ billable hours",
  formulaExplanation:
    "The income target is first adjusted upward for the tax reserve, then business expenses and a profit buffer are added. Dividing by realistic billable hours exposes the rate required to support the freelance business.",
  workedExample: {
    title: "Example: $85,000 income target, $9,000 expenses and 24 billable hours for 46 weeks",
    steps: ["Tax-adjusted income target is $85,000 ÷ 75% = $113,333 before rounding.", "Add $9,000 expenses and a 15% buffer to estimate required revenue.", "Billable capacity is 24 × 46 = 1,104 hours per year.", "Divide required revenue by billable hours for the hourly rate."],
    result: "The output also compares the result with the misleading naive conversion that assumes 2,080 fully billable hours.",
  },
  content: [
    {
      heading: "Why a salary conversion is not a freelance rate",
      paragraphs: [
        "Dividing a salary by 2,080 hours assumes every working hour is paid. Freelancers spend time on sales, administration, invoicing, learning, revisions, unpaid proposals and client communication. They also pay for software, insurance, equipment and time off that an employer may otherwise subsidize.",
        "The billable-hours input is therefore the most important part of the model. Being honest about capacity usually raises the required rate, but it produces a number that can actually sustain the business.",
      ],
    },
    {
      heading: "The tax reserve is a planning allowance",
      paragraphs: [
        "The calculator treats desired income as what you want left after the entered tax reserve. Real self-employment, income, state and local tax treatment depends on jurisdiction, deductions, entity structure and personal circumstances.",
        "Use a rate supplied by your accountant or a conservative planning assumption. Do not treat the result as a tax calculation or as proof that enough money has been reserved.",
      ],
    },
    {
      heading: "Use the capacity table before discounting",
      paragraphs: [
        "The comparison table shows how quickly the required rate rises when billable capacity falls. If a client asks for a discount, the table helps quantify how much additional volume or efficiency is needed to make the lower rate viable.",
        "A rate can still be wrong for the market even when it is mathematically necessary. If buyers will not pay it, the business must reduce costs, change positioning, productize services, increase utilization or revisit the income target.",
      ],
    },
  ],
  faq: [
    { question: "How do freelancers calculate an hourly rate?", answer: "Estimate required annual revenue from income goals, tax reserves, expenses and profit buffer, then divide by realistic billable hours rather than total working hours." },
    { question: "Why not divide desired salary by 2,080 hours?", answer: "That assumes 40 fully billable hours for 52 weeks and ignores expenses, taxes, vacation, sales, administration and unpaid time. It usually understates the required freelance rate." },
    { question: "What is a billable hour?", answer: "An hour you can invoice to a client. Sales, bookkeeping, marketing, learning and many internal tasks are necessary work but usually not billable." },
    { question: "Does this calculate taxes?", answer: "No. The tax reserve is a user-entered planning percentage. Actual tax liability depends on jurisdiction, deductions, entity structure and personal circumstances." },
  ],
  relatedCalculators: ["hourly-to-annual-salary", "profit-margin", "break-even", "sales-tax"],
  relatedArticles: [
    { href: "/blog/best-budgeting-apps-ranked", label: "Best Budgeting Apps in 2026", description: "Track irregular freelance income, tax reserves and business expenses." },
    { href: "/blog/the-subscription-audit-find-and-cancel-everything-you-pay-for", label: "Subscription Audit Guide", description: "Recurring software costs directly affect the freelance rate you need." },
  ],
  disclaimer: "This is a planning model, not tax, accounting or employment advice. It does not calculate benefits, retirement contributions, insurance, overtime, late payment risk or jurisdiction-specific tax liability.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
} satisfies CalculatorDefinition;

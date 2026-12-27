import type { CalculatorDefinition } from "../types";
import { currencyInput, moneyInput } from "./shared";

export const hourlyToAnnualSalaryCalculator = {
  id: "hourly-to-annual-salary",
  slug: "hourly-to-annual-salary",
  category: "business",
  title: "Hourly to Annual Salary Calculator",
  shortTitle: "Hourly to salary",
  h1: "Hourly to Annual Salary Calculator",
  description:
    "Free hourly to annual salary calculator. Convert an hourly rate into weekly, biweekly, monthly and annual gross pay using your actual hours and paid weeks.",
  keywords: ["hourly to annual salary calculator", "hourly wage to salary", "annual salary from hourly rate", "hourly pay converter"],
  icon: "calculator",
  inputs: [
    currencyInput(),
    moneyInput("hourlyRate", "Hourly rate", "32.50", "Gross hourly wage before taxes and deductions."),
    {
      id: "hoursPerWeek",
      type: "number",
      label: "Hours per week",
      help: "Paid hours in a typical week.",
      defaultValue: "40",
      min: 0,
      step: 0.25,
      inputMode: "decimal",
    },
    {
      id: "weeksPerYear",
      type: "number",
      label: "Paid weeks per year",
      help: "Use fewer than 52 when unpaid time off or seasonal gaps apply.",
      defaultValue: "52",
      min: 0,
      max: 52,
      step: 0.5,
      inputMode: "decimal",
    },
  ],
  exampleValues: { currency: "USD", hourlyRate: "32.50", hoursPerWeek: "40", weeksPerYear: "52" },
  formula: "Annual gross pay = hourly rate × hours per week × paid weeks per year",
  formulaExplanation:
    "The conversion multiplies hourly pay by weekly schedule and paid weeks. Monthly pay is annual pay divided by 12; biweekly pay is annual pay divided by 26. These are gross amounts before taxes and deductions.",
  workedExample: {
    title: "Example: $32.50 per hour for 40 hours and 52 weeks",
    steps: ["Weekly pay is $32.50 × 40 = $1,300.", "Annual pay is $1,300 × 52 = $67,600.", "Monthly average is $67,600 ÷ 12 = about $5,633.", "Biweekly average is $67,600 ÷ 26 = $2,600."],
    result: "The gross annual equivalent is $67,600 before taxes, deductions, overtime and benefits.",
  },
  content: [
    {
      heading: "Gross pay is not take-home pay",
      paragraphs: [
        "This conversion shows gross earnings before income tax, payroll tax, benefits, retirement contributions, insurance and other deductions. Take-home pay can be substantially lower and depends on jurisdiction, filing status and benefit elections.",
        "Overtime is not modeled. If weekly hours include overtime paid at a different rate, calculate regular and overtime pay separately or enter an effective blended hourly rate with caution.",
      ],
    },
    {
      heading: "Paid weeks matter more than people expect",
      paragraphs: [
        "The common shortcut uses 40 hours and 52 weeks, or 2,080 hours per year. That shortcut is appropriate only when all those weeks are actually paid. Seasonal workers, contractors and people with unpaid leave should reduce the weeks input instead of assuming continuous pay.",
        "Two unpaid weeks reduce annual gross pay by two weekly paychecks. On a $1,300 weekly schedule, that is a $2,600 difference before deductions.",
      ],
    },
    {
      heading: "Monthly figures are averages",
      paragraphs: [
        "Annual pay divided by 12 is a budgeting average, not necessarily the amount deposited every month. Weekly and biweekly payroll calendars produce months with different numbers of paychecks.",
        "Use the weekly or biweekly output when matching a payroll schedule, and the monthly average when comparing housing, subscriptions or recurring expenses.",
      ],
    },
  ],
  faq: [
    { question: "How do you convert hourly pay to annual salary?", answer: "Multiply the hourly rate by hours per week and paid weeks per year. At 40 hours and 52 weeks, annual pay equals hourly rate times 2,080." },
    { question: "Is the result before or after tax?", answer: "Before tax. It is gross pay and does not include deductions, benefits, overtime or employer contributions." },
    { question: "What if I do not work 52 weeks?", answer: "Enter the number of weeks you are actually paid. Using fewer weeks gives a more realistic annual gross estimate for seasonal or unpaid-time schedules." },
    { question: "Is monthly pay exactly annual divided by 12?", answer: "Mathematically yes for an annual average, but actual deposits depend on whether payroll is weekly, biweekly, semimonthly or monthly." },
  ],
  relatedCalculators: ["freelance-hourly-rate", "break-even", "sales-tax", "percentage"],
  relatedArticles: [
    { href: "/blog/best-budgeting-apps-ranked", label: "Best Budgeting Apps in 2026", description: "Turn gross pay estimates into a realistic monthly budget." },
    { href: "/blog/the-subscription-audit-find-and-cancel-everything-you-pay-for", label: "Subscription Audit Guide", description: "Compare recurring costs with your actual income rhythm." },
  ],
  disclaimer: "This is a gross-pay conversion only. It does not calculate tax, overtime, benefits, deductions, holiday pay or local labor-rule compliance.",
  lastReviewed: "2026-12-28",
  addedAt: "2026-12-28",
} satisfies CalculatorDefinition;

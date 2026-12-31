import type { CalculatorDefinition } from "../types";

export const percentageCalculator = {
  id: "percentage",
  slug: "percentage",
  category: "mathematics",
  title: "Percentage Calculator",
  shortTitle: "Percentage",
  h1: "Percentage Calculator",
  description:
    "Free percentage calculator with three modes: calculate a percentage of a number, find what percent one number is of another, and calculate percentage change.",
  keywords: ["percentage calculator", "percent of calculator", "percentage change calculator", "what percent calculator"],
  icon: "percent",
  popular: true,
  inputs: [
    {
      id: "mode",
      type: "select",
      label: "Calculation mode",
      defaultValue: "percent-of",
      help: "Choose the percentage question you want to answer.",
      options: [
        { value: "percent-of", label: "What is X% of Y?" },
        { value: "what-percent", label: "X is what percent of Y?" },
        { value: "percent-change", label: "Percentage change from X to Y" },
      ],
    },
    {
      id: "percentage",
      type: "number",
      label: "Percentage",
      help: "The percentage rate. For example, enter 15 for 15%.",
      defaultValue: "15",
      step: 0.01,
      inputMode: "decimal",
      visibleWhen: { inputId: "mode", equals: "percent-of" },
    },
    {
      id: "base",
      type: "number",
      label: "Number",
      help: "The number you want to take a percentage of.",
      defaultValue: "200",
      step: 0.01,
      inputMode: "decimal",
      visibleWhen: { inputId: "mode", equals: "percent-of" },
    },
    {
      id: "part",
      type: "number",
      label: "Part",
      help: "The smaller or compared value.",
      defaultValue: "30",
      step: 0.01,
      inputMode: "decimal",
      visibleWhen: { inputId: "mode", equals: "what-percent" },
    },
    {
      id: "whole",
      type: "number",
      label: "Whole",
      help: "The total or reference value. It cannot be zero.",
      defaultValue: "200",
      step: 0.01,
      inputMode: "decimal",
      visibleWhen: { inputId: "mode", equals: "what-percent" },
    },
    {
      id: "initial",
      type: "number",
      label: "Starting value",
      help: "The original value before the change. It cannot be zero.",
      defaultValue: "80",
      step: 0.01,
      inputMode: "decimal",
      visibleWhen: { inputId: "mode", equals: "percent-change" },
    },
    {
      id: "final",
      type: "number",
      label: "Final value",
      help: "The value after the change.",
      defaultValue: "100",
      step: 0.01,
      inputMode: "decimal",
      visibleWhen: { inputId: "mode", equals: "percent-change" },
    },
  ],
  exampleValues: { mode: "percent-of", percentage: "15", base: "200", part: "30", whole: "200", initial: "80", final: "100" },
  formula: "Percentage of a number = Percentage ÷ 100 × Number; Percentage change = (Final − Initial) ÷ |Initial| × 100",
  formulaExplanation:
    "A percentage is a ratio out of one hundred. Every percentage calculation becomes reliable once you identify which value is the denominator: the base number, the whole, or the starting value.",
  workedExample: {
    title: "Example: what is 15% of 200?",
    steps: ["Convert the percentage to a decimal: 15 ÷ 100 = 0.15.", "Multiply by the number: 0.15 × 200 = 30.", "Check the reverse calculation: 30 ÷ 200 × 100 = 15%."],
    result: "15% of 200 is 30.",
  },
  content: [
    {
      heading: "The three percentage questions people actually ask",
      paragraphs: [
        "Most percentage problems are one of three forms. You may know a rate and need the amount, such as 15% of a bill. You may know two amounts and need the rate, such as 30 out of 200. Or you may need the change between an old and a new value, such as a price moving from $80 to $100.",
        "The calculator separates those modes because the denominator changes. Entering the same two numbers in the wrong mode answers a different question. That is the source of many percentage mistakes in discounts, taxes, tips, grades, analytics reports and price comparisons.",
      ],
    },
    {
      heading: "How percentage change works",
      paragraphs: [
        "Percentage change compares the size of a change with the starting value. A move from 80 to 100 is an increase of 20 over a starting value of 80, so the increase is 25%. The reverse move from 100 to 80 is a decrease of 20 over 100, which is 20%. The same absolute change produces different percentages because the denominator changed.",
        "This asymmetry matters in real life. If an investment falls 50%, it must rise 100% just to return to its starting value. If a price rises 25%, a 20% discount does not return it to the original price. Percentages are relative, not absolute units.",
      ],
    },
    {
      heading: "Common percentage mistakes",
      paragraphs: [
        "The most common mistake is adding or subtracting percentages that belong to different bases. A 10% increase followed by a 10% decrease does not cancel out: 100 becomes 110, then 99. Another mistake is confusing percentage points with percent. Moving from a 5% conversion rate to a 6% conversion rate is one percentage point, but a 20% relative increase.",
        "A third mistake is dividing by the final value when the question asks for change from the starting value. The denominator should match the language of the question. “What percent of” uses the whole. “Percent change from” uses the starting value.",
      ],
      list: ["Percentage points measure the simple difference between two percentages.", "Relative percent change compares that difference with the starting percentage.", "Division by zero is undefined, so percentage change cannot start from zero."],
    },
    {
      heading: "Where percentage math shows up",
      paragraphs: [
        "Percentage calculations sit underneath discounts, sales tax, tips, interest, conversion rates, profit margins, ad performance, test scores and survey results. They are simple mathematically but easy to misuse when the base value is unclear.",
        "When a percentage matters financially, write down the base beside it. “20% off” needs the original price. “Conversion rose 20%” needs the starting conversion rate. “Margin is 30%” needs the revenue denominator. The habit prevents most practical errors before they reach a spreadsheet or report.",
      ],
    },
  ],
  faq: [
    {
      question: "How do you calculate a percentage of a number?",
      answer: "Divide the percentage by 100 and multiply by the number. For example, 15% of 200 is 0.15 × 200 = 30.",
    },
    {
      question: "How do you calculate what percent one number is of another?",
      answer: "Divide the part by the whole and multiply by 100. For example, 30 out of 200 is 30 ÷ 200 × 100 = 15%.",
    },
    {
      question: "Why can percentage change not start at zero?",
      answer: "Percentage change divides by the starting value. Division by zero is undefined, so there is no finite percentage change from zero to another number.",
    },
    {
      question: "What is the difference between percent and percentage points?",
      answer: "Percentage points are the direct difference between two percentages. Relative percent change compares that difference with the starting percentage. A move from 5% to 6% is 1 percentage point and a 20% relative increase.",
    },
  ],
  relatedCalculators: ["profit-margin", "markup", "break-even"],
  relatedArticles: [
    {
      href: "/blog/streaming-bundle-math-when-bundles-save-and-when-they-trap",
      label: "Are Streaming Bundles Actually Cheaper?",
      description: "A consumer-friendly example of why percentages and actual dollars must be read together.",
    },
    {
      href: "/blog/boxing-day-ecommerce-tech-trends",
      label: "Boxing Day Tech Sales Exposed",
      description: "How discount percentages can obscure the real reference price.",
    },
  ],
  references: [
    { href: "https://openstax.org/books/prealgebra-2e/pages/6-2-solve-general-applications-of-percent", label: "OpenStax Prealgebra: applications of percent" },
  ],
  disclaimer: "This calculator performs general percentage arithmetic. Always confirm which base value a real-world percentage uses.",
  lastReviewed: "2026-12-27",
} satisfies CalculatorDefinition;

import { calculatorCategories, calculatorCategorySlugs } from "./taxonomy";
import type { CalculatorCategory, CalculatorCategorySlug, CalculatorDefinition, ToolIcon } from "./types";
import { breakEvenCalculator } from "./calculators/break-even";
import { markupCalculator } from "./calculators/markup";
import { percentageCalculator } from "./calculators/percentage";
import { profitMarginCalculator } from "./calculators/profit-margin";
import { roasCalculator } from "./calculators/roas";

export const calculators: CalculatorDefinition[] = [
  profitMarginCalculator,
  markupCalculator,
  roasCalculator,
  breakEvenCalculator,
  percentageCalculator,
];

export interface LegacyTool {
  title: string;
  href: string;
  description: string;
  icon: ToolIcon;
  popular?: boolean;
}

export const legacyTools: LegacyTool[] = [
  {
    title: "Subscription cost calculator",
    href: "/tools/subscription-calculator",
    description: "Add up monthly subscriptions and see the honest yearly and five-year cost.",
    icon: "calculator",
    popular: true,
  },
  {
    title: "Liquid syntax checker",
    href: "/tools/liquid-check",
    description: "Check Shopify Liquid for syntax errors and practical theme-development warnings.",
    icon: "wrench",
  },
];

export function calculatorPath(category: CalculatorCategorySlug, slug: string): string {
  return `/tools/calculators/${category}/${slug}`;
}

export function calculatorUrl(tool: CalculatorDefinition): string {
  return calculatorPath(tool.category, tool.slug);
}

export function getCalculator(category: string, slug: string): CalculatorDefinition | undefined {
  return calculators.find((tool) => tool.category === category && tool.slug === slug);
}

export function getCalculatorById(id: CalculatorDefinition["id"]): CalculatorDefinition {
  const tool = calculators.find((candidate) => candidate.id === id);
  if (!tool) throw new Error(`Missing calculator definition: ${id}`);
  return tool;
}

export function calculatorsByCategory(category: CalculatorCategorySlug): CalculatorDefinition[] {
  return calculators.filter((tool) => tool.category === category);
}

export function activeCalculatorCategories(): CalculatorCategory[] {
  return calculatorCategorySlugs
    .map((slug) => calculatorCategories[slug])
    .filter((category) => calculatorsByCategory(category.slug).length > 0);
}

export function relatedCalculators(tool: CalculatorDefinition): CalculatorDefinition[] {
  return tool.relatedCalculators.map((id) => getCalculatorById(id)).filter((candidate) => candidate.id !== tool.id);
}

export function popularCalculators(): CalculatorDefinition[] {
  return calculators.filter((tool) => tool.popular);
}

export function validateCalculatorRegistry(): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();
  for (const tool of calculators) {
    const key = `${tool.category}/${tool.slug}`;
    if (seen.has(key)) problems.push(`Duplicate calculator route: ${key}`);
    seen.add(key);
    if (!calculatorCategories[tool.category]) problems.push(`Unknown calculator category: ${tool.category}`);
    for (const related of tool.relatedCalculators) {
      if (!calculators.some((candidate) => candidate.id === related)) problems.push(`${tool.id} references missing calculator ${related}`);
    }
  }
  return problems;
}

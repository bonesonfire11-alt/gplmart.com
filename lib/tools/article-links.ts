import type { CalculatorId } from "./types";

const toolsByArticleSlug: Record<string, CalculatorId[]> = {
  "how-to-start-an-online-store-complete-guide": ["profit-margin", "markup", "break-even", "roas"],
  "shopify-review-honest-assessment": ["profit-margin", "markup", "break-even"],
  "boxing-day-ecommerce-tech-trends": ["percentage", "markup"],
  "streaming-bundle-math-when-bundles-save-and-when-they-trap": ["percentage"],
  "the-rotation-method-one-streaming-service-at-a-time": ["percentage"],
  "the-subscription-audit-find-and-cancel-everything-you-pay-for": ["percentage"],
};

export function calculatorIdsForArticle(slug: string): CalculatorId[] {
  return toolsByArticleSlug[slug] ?? [];
}

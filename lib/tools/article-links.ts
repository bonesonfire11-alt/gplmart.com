import type { CalculatorId } from "./types";

// Editorial cross-links are deliberately narrow: a calculator is shown only when the article directly uses that math.
const toolsByArticleSlug: Record<string, CalculatorId[]> = {
  "how-to-start-an-online-store-complete-guide": ["profit-margin", "markup", "shopify-profit", "product-pricing", "break-even"],
  "shopify-review-honest-assessment": ["shopify-profit", "shopify-fee", "payment-processing-fee", "product-pricing"],
  "boxing-day-ecommerce-tech-trends": ["discount", "percentage"],
  "streaming-bundle-math-when-bundles-save-and-when-they-trap": ["percentage"],
  "best-budgeting-apps-ranked": ["savings-goal", "credit-card-payoff", "hourly-to-annual-salary"],
};

export function calculatorIdsForArticle(slug: string): CalculatorId[] {
  return toolsByArticleSlug[slug] ?? [];
}

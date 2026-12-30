import type { CalculatorId } from "./types";

const toolsByArticleSlug: Record<string, CalculatorId[]> = {
  "how-to-start-an-online-store-complete-guide": ["profit-margin", "markup", "shopify-profit", "product-pricing", "break-even-roas", "customer-acquisition-cost"],
  "shopify-review-honest-assessment": ["shopify-profit", "shopify-fee", "payment-processing-fee", "product-pricing"],
  "boxing-day-ecommerce-tech-trends": ["discount", "percentage", "marketplace-fee", "profit-margin"],
  "streaming-bundle-math-when-bundles-save-and-when-they-trap": ["percentage"],
  "the-rotation-method-one-streaming-service-at-a-time": ["percentage"],
  "the-subscription-audit-find-and-cancel-everything-you-pay-for": ["percentage", "credit-card-payoff", "savings-goal"],
  "best-budgeting-apps-ranked": ["savings-goal", "compound-interest", "percentage", "hourly-to-annual-salary", "sales-tax"],
  "best-web-hosting-tested-and-ranked": ["adsense-revenue", "conversion-rate"],
};

export function calculatorIdsForArticle(slug: string): CalculatorId[] {
  return toolsByArticleSlug[slug] ?? [];
}

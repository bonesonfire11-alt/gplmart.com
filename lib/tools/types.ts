export type CalculatorCategorySlug =
  | "business"
  | "ecommerce"
  | "marketing"
  | "finance"
  | "mathematics"
  | "construction"
  | "health"
  | "automotive"
  | "date-time";

export type ReservedToolSectionSlug =
  | "converters"
  | "generators"
  | "developer-tools"
  | "seo-tools"
  | "image-tools"
  | "text-tools";

export type ToolIcon =
  | "calculator"
  | "percent"
  | "trending-up"
  | "scale"
  | "target"
  | "pie-chart"
  | "bar-chart"
  | "dollar"
  | "receipt"
  | "shopping-cart"
  | "megaphone"
  | "sigma"
  | "hard-hat"
  | "heart-pulse"
  | "car"
  | "calendar"
  | "ruler"
  | "wrench";

export interface CalculatorCategory {
  slug: CalculatorCategorySlug;
  name: string;
  shortName: string;
  description: string;
  guidance?: string[];
  icon: ToolIcon;
}

interface InputVisibility {
  inputId: string;
  equals: string | string[];
}

interface InputBase {
  id: string;
  label: string;
  help?: string;
  required?: boolean;
  defaultValue: string;
  visibleWhen?: InputVisibility;
}

export interface NumberInput extends InputBase {
  type: "number";
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  inputMode?: "decimal" | "numeric";
}

export interface SliderInput extends InputBase {
  type: "slider";
  min: number;
  max: number;
  step: number;
}

export interface SelectInput extends InputBase {
  type: "select";
  options: { value: string; label: string }[];
}

export interface DateInput extends InputBase {
  type: "date";
  min?: string;
  max?: string;
}

export type CalculatorInput = NumberInput | SliderInput | SelectInput | DateInput;

export type CalculatorId =
  | "profit-margin"
  | "markup"
  | "roas"
  | "break-even"
  | "percentage"
  | "shopify-profit"
  | "shopify-fee"
  | "dropshipping-profit"
  | "product-pricing"
  | "payment-processing-fee"
  | "marketplace-fee"
  | "discount"
  | "break-even-roas"
  | "google-ads-roi"
  | "facebook-ads-cost"
  | "conversion-rate"
  | "ctr"
  | "cpc"
  | "cpm"
  | "cpa"
  | "customer-acquisition-cost"
  | "customer-lifetime-value"
  | "adsense-revenue"
  | "email-marketing-roi"
  | "affiliate-commission"
  | "freelance-hourly-rate"
  | "hourly-to-annual-salary"
  | "sales-tax"
  | "gst"
  | "vat";

export interface ToolLink {
  href: string;
  label: string;
  description?: string;
}

export interface CalculatorContentSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface CalculatorDefinition {
  id: CalculatorId;
  slug: string;
  category: CalculatorCategorySlug;
  title: string;
  shortTitle: string;
  h1: string;
  description: string;
  keywords: string[];
  icon: ToolIcon;
  popular?: boolean;
  inputs: CalculatorInput[];
  exampleValues: Record<string, string>;
  formula: string;
  formulaExplanation: string;
  workedExample: {
    title: string;
    steps: string[];
    result: string;
  };
  content: CalculatorContentSection[];
  faq: { question: string; answer: string }[];
  relatedCalculators: CalculatorId[];
  relatedArticles: ToolLink[];
  references?: ToolLink[];
  disclaimer?: string;
  lastReviewed: string;
  addedAt?: string;
  rateVerification?: {
    verifiedAt: string;
    summary: string;
  };
}

export type ResultValueKind = "currency" | "percent" | "number" | "ratio" | "text";

export interface ResultValue {
  kind: ResultValueKind;
  value: number | string | null;
  precision?: number;
}

export interface ResultItem {
  label: string;
  value: ResultValue;
  primary?: boolean;
  help?: string;
  tone?: "positive" | "negative" | "neutral";
}

export interface ResultTable {
  caption: string;
  columns: string[];
  rows: { label: string; values: ResultValue[] }[];
}

export interface ResultChart {
  title: string;
  bars: { label: string; value: number; display: ResultValue }[];
}

export interface CalculationResult {
  errors: Record<string, string>;
  results: ResultItem[];
  note?: string;
  table?: ResultTable;
  chart?: ResultChart;
}

export type CalculatorRuntimeDefinition = Pick<CalculatorDefinition, "id" | "title" | "inputs" | "exampleValues">;

export type RawInputValues = Record<string, string>;
export type ParsedInputValues = Record<string, number | string | undefined>;

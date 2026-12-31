export type CalculatorCategorySlug =
  | "business"
  | "ecommerce"
  | "marketing"
  | "finance"
  | "mathematics"
  | "construction"
  | "health"
  | "automotive"
  | "energy"
  | "technology"
  | "date-time"
  | "home-improvement"
  | "gardening";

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
  | "wrench"
  | "zap"
  | "sun"
  | "battery"
  | "plug"
  | "fuel"
  | "gauge"
  | "timer"
  | "lightbulb";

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

export type UnitDimension = "length" | "small" | "area" | "volume" | "capacity" | "mass" | "density" | "coverage" | "pricePerArea" | "pricePerVolume" | "pricePerMass" | "perArea";

export type MeasurementSystem = "metric" | "imperial";

export interface NumberInput extends InputBase {
  type: "number";
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  inputMode?: "decimal" | "numeric";
  /** Converted automatically when the "system" select changes. Use "{u}" in the label. */
  unit?: UnitDimension;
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
  /** Replaces the default with the visitor's current date in the browser. */
  defaultToday?: boolean;
}

export interface TimeInput extends InputBase {
  type: "time";
}

export interface TextInput extends InputBase {
  type: "text";
}

export type ScalarInput = NumberInput | SliderInput | SelectInput | DateInput | TimeInput | TextInput;

/** Repeatable group (rooms, loans, shifts). The raw value is a JSON array of string records. */
export interface RowsInput extends InputBase {
  type: "rows";
  rowLabel: string;
  columns: ScalarInput[];
  minRows?: number;
  maxRows?: number;
}

export type CalculatorInput = ScalarInput | RowsInput;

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
  | "vat"
  | "compound-interest" | "loan-emi" | "mortgage" | "loan-comparison" | "credit-card-payoff"
  | "savings-goal" | "simple-interest" | "sip" | "roi" | "inflation"
  | "age" | "date-difference" | "time-duration" | "business-days" | "tip"
  | "ratio" | "unit-price" | "grade" | "gpa" | "time-card"
  | "concrete" | "paint" | "tile" | "flooring" | "gravel" | "mulch" | "drywall" | "fence" | "square-footage" | "paver"
  | "roofing" | "deck-board" | "wallpaper" | "brick" | "concrete-block" | "mortar" | "insulation" | "asphalt" | "topsoil"
  | "raised-bed-soil" | "lawn-seed" | "sod" | "pool-volume" | "pond-volume" | "compost"
  | "electricity-bill" | "ac-electricity-cost" | "heater-electricity-cost" | "appliance-cost-comparison" | "kwh-consumption"
  | "time-of-use-cost" | "standby-power-cost" | "heat-pump-operating-cost" | "led-energy-savings" | "battery-runtime"
  | "generator-fuel-cost" | "solar-payback" | "solar-panel-sizing" | "solar-battery-capacity" | "power-bank-capacity"
  | "ev-charging-cost" | "ev-vs-petrol-cost" | "fuel-cost" | "car-ownership-cost" | "fuel-economy"
  | "car-loan" | "car-lease" | "car-depreciation" | "ev-charging-time" | "ev-range";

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
  diagram?: DiagramId;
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

export type DiagramId = "slab" | "room" | "roof" | "tile" | "pool" | "fence" | "wall" | "bed" | "deck";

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
  /** Long supporting tables (amortization, shopping list) shown collapsed with their own CSV export. */
  schedules?: ResultTable[];
}

export type CalculatorRuntimeDefinition = Pick<CalculatorDefinition, "id" | "title" | "inputs" | "exampleValues">;

export type RawInputValues = Record<string, string>;
export type ParsedRow = Record<string, number | string | undefined>;
export type ParsedInputValues = Record<string, number | string | ParsedRow[] | undefined>;

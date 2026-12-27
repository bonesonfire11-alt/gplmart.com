import type { CalculatorCategory, CalculatorCategorySlug, ReservedToolSectionSlug } from "./types";

export const calculatorCategories: Record<CalculatorCategorySlug, CalculatorCategory> = {
  business: {
    slug: "business",
    name: "Business calculators",
    shortName: "Business",
    description: "Pricing, profitability and operating-math tools for founders, freelancers and small business teams.",
    guidance: [
      "Business calculators are most useful when the inputs are tied to one clearly defined unit: one order, one product, one billable hour or one month of operation. Mixing time periods or cost bases produces precise-looking answers to the wrong question.",
      "Use the result as a decision signal rather than a verdict. A margin, break-even point or cost ratio should lead to a follow-up question about volume, overhead, cash flow, risk or customer demand before money is committed.",
    ],
    icon: "receipt",
  },
  ecommerce: {
    slug: "ecommerce",
    name: "E-commerce calculators",
    shortName: "E-commerce",
    description: "Store economics tools for product pricing, order profitability and merchandising decisions.",
    guidance: [
      "E-commerce pricing is sensitive to small fees. Payment processing, marketplace commissions, shipping subsidies, packaging and returns can each remove several points from a product's apparent profit. Add those costs deliberately before comparing a target price with a competitor's headline price.",
      "A useful store calculation separates product-level economics from channel-level economics. A product can be profitable in direct organic sales and unprofitable when sold through paid ads or a high-commission marketplace.",
    ],
    icon: "shopping-cart",
  },
  marketing: {
    slug: "marketing",
    name: "Marketing calculators",
    shortName: "Marketing",
    description: "Campaign measurement tools that separate revenue, spend and profit instead of hiding behind vanity metrics.",
    guidance: [
      "Marketing ratios are only as reliable as the attribution behind them. Before comparing campaigns, confirm whether revenue is platform-reported, last-click, blended or incrementality-tested, and keep the measurement method consistent.",
      "Revenue efficiency and profitability are different questions. These calculators keep both visible so a strong top-line ratio cannot hide weak product margins, fulfillment costs or unsustainable acquisition spending.",
    ],
    icon: "megaphone",
  },
  finance: {
    slug: "finance",
    name: "Finance calculators",
    shortName: "Finance",
    description: "Everyday finance math for costs, returns, break-even points and planning decisions.",
    guidance: [
      "Financial planning calculations are simplifications by design. They are best used to test whether an idea is plausible, compare scenarios and expose assumptions that deserve a more detailed forecast.",
      "Always check the time period and cash-flow timing behind the inputs. A profitable monthly break-even calculation can still fail in practice if inventory, payroll or advertising costs arrive long before customer payments.",
    ],
    icon: "dollar",
  },
  mathematics: {
    slug: "mathematics",
    name: "Math calculators",
    shortName: "Math",
    description: "Accurate everyday mathematics utilities with the formula and worked steps shown beside the answer.",
    guidance: [
      "Good math tools do more than return a number. They show which value is the base or denominator, because that choice is usually where real-world percentage and ratio mistakes happen.",
      "Use the worked example to confirm that the calculator interprets the question the same way you do. The same two numbers can answer several different questions depending on which one is treated as the reference value.",
    ],
    icon: "sigma",
  },
  construction: {
    slug: "construction",
    name: "Construction calculators",
    shortName: "Construction",
    description: "Material, measurement and estimating tools for building and renovation work.",
    icon: "hard-hat",
  },
  health: {
    slug: "health",
    name: "Health calculators",
    shortName: "Health",
    description: "General wellness math tools with careful explanations and clear limitations.",
    icon: "heart-pulse",
  },
  automotive: {
    slug: "automotive",
    name: "Automotive calculators",
    shortName: "Automotive",
    description: "Vehicle cost, fuel and ownership math tools for drivers and buyers.",
    icon: "car",
  },
  "date-time": {
    slug: "date-time",
    name: "Date and time calculators",
    shortName: "Date & time",
    description: "Date, duration and scheduling tools for practical everyday planning.",
    icon: "calendar",
  },
};

export const calculatorCategorySlugs = Object.keys(calculatorCategories) as CalculatorCategorySlug[];

export const reservedToolSections: { slug: ReservedToolSectionSlug; name: string }[] = [
  { slug: "converters", name: "Converters" },
  { slug: "generators", name: "Generators" },
  { slug: "developer-tools", name: "Developer tools" },
  { slug: "seo-tools", name: "SEO tools" },
  { slug: "image-tools", name: "Image tools" },
  { slug: "text-tools", name: "Text tools" },
];

export function isCalculatorCategory(value: string): value is CalculatorCategorySlug {
  return value in calculatorCategories;
}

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
    guidance: [
      "Measure the space twice and in one system before ordering. A small error in depth or thickness changes a volume estimate far more than the same error in length, because depth is usually the smallest number in the calculation.",
      "These tools estimate material quantities and cost from the specifications you enter. Check yields and coverage on the product you will actually buy. They are not structural design, code compliance or safety assessments.",
    ],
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
    guidance: [
      "Vehicle decisions mix several different cost types: depreciation, financing, energy, insurance, maintenance, taxes and one-time fees. Compare them over the same ownership period and distance before drawing a conclusion.",
      "Fuel economy, EV efficiency, charging loss and range depend on driving conditions. Use measurements from your own vehicle or manufacturer data for the same test basis, and treat every price as an editable scenario rather than a market average.",
    ],
    icon: "car",
  },
  energy: {
    slug: "energy",
    name: "Energy calculators",
    shortName: "Energy",
    description: "Electricity, appliance, heating, solar and battery cost tools built around transparent user-entered assumptions.",
    guidance: [
      "Energy calculations are only as useful as the tariff and usage inputs behind them. Replace illustrative rates with your bill, measured consumption or a quote, and separate one-time purchases from recurring operating costs.",
      "Power and energy answer different questions. Watts and kilowatts describe rate of use, while watt-hours and kilowatt-hours describe accumulated energy. These tools keep the conversion explicit.",
    ],
    icon: "zap",
  },
  technology: {
    slug: "technology",
    name: "Technology calculators",
    shortName: "Technology",
    description: "Practical device and battery math tools with transparent unit conversion and safety boundaries.",
    guidance: [
      "Battery marketing often mixes capacity, power and runtime. Convert milliamp-hours to watt-hours before comparing products at different voltages, then apply usable capacity and conversion losses separately.",
      "These tools estimate energy only. They do not assess charging protocol compatibility, cable quality, electrical safety, airline approval or whether a device can supply a peak load.",
    ],
    icon: "battery",
  },
  "date-time": {
    slug: "date-time",
    name: "Date and time calculators",
    shortName: "Date & time",
    description: "Date, duration and scheduling tools for practical everyday planning.",
    guidance: [
      "Date math depends on definitions that are easy to overlook: whether the end date counts, which days form the weekend and which holidays apply. Each calculator states its convention next to the result.",
      "For contracts, payroll and legal deadlines, confirm the counting rule in the governing document. Calendar arithmetic cannot know which rule your agreement uses.",
    ],
    icon: "calendar",
  },
  "home-improvement": {
    slug: "home-improvement",
    name: "Home improvement calculators",
    shortName: "Home improvement",
    description: "Room-by-room material estimators for paint, flooring, tile, fencing, decking and other home projects.",
    guidance: [
      "Start from a simple sketch with each wall, room or run labelled, then enter them as separate rows. That makes a wrong measurement easy to find and lets you reuse the same numbers for flooring, paint and trim.",
      "Order quantities round up to whole containers and boxes. Keep the label from what you buy: batch, shade and size can differ between production runs.",
    ],
    icon: "wrench",
  },
  gardening: {
    slug: "gardening",
    name: "Gardening calculators",
    shortName: "Gardening",
    description: "Soil, mulch, compost, lawn and pond estimators for planting and landscaping projects.",
    guidance: [
      "Loose landscaping materials settle, so depth measured on the day of delivery is not the depth you will have a month later. Choose the allowance that matches your material and how you will compact it.",
      "Weight depends heavily on moisture and composition. Ask the supplier for the density of the actual product before arranging transport.",
    ],
    icon: "ruler",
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

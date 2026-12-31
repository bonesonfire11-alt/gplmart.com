import { calculatorCategories, calculatorCategorySlugs } from "./taxonomy";
import type { CalculatorCategory, CalculatorCategorySlug, CalculatorDefinition, ToolIcon } from "./types";
import { adsenseRevenueCalculator } from "./calculators/adsense-revenue";
import { affiliateCommissionCalculator } from "./calculators/affiliate-commission";
import { breakEvenCalculator } from "./calculators/break-even";
import { breakEvenRoasCalculator } from "./calculators/break-even-roas";
import { conversionRateCalculator } from "./calculators/conversion-rate";
import { cpaCalculator } from "./calculators/cpa";
import { cpcCalculator } from "./calculators/cpc";
import { cpmCalculator } from "./calculators/cpm";
import { ctrCalculator } from "./calculators/ctr";
import { customerAcquisitionCostCalculator } from "./calculators/customer-acquisition-cost";
import { customerLifetimeValueCalculator } from "./calculators/customer-lifetime-value";
import { discountCalculator } from "./calculators/discount";
import { dropshippingProfitCalculator } from "./calculators/dropshipping-profit";
import { emailMarketingRoiCalculator } from "./calculators/email-marketing-roi";
import { facebookAdsCostCalculator } from "./calculators/facebook-ads-cost";
import { freelanceHourlyRateCalculator } from "./calculators/freelance-hourly-rate";
import { googleAdsRoiCalculator } from "./calculators/google-ads-roi";
import { gstCalculator } from "./calculators/gst";
import { hourlyToAnnualSalaryCalculator } from "./calculators/hourly-to-annual-salary";
import { markupCalculator } from "./calculators/markup";
import { marketplaceFeeCalculator } from "./calculators/marketplace-fee";
import { paymentProcessingFeeCalculator } from "./calculators/payment-processing-fee";
import { percentageCalculator } from "./calculators/percentage";
import { productPricingCalculator } from "./calculators/product-pricing";
import { profitMarginCalculator } from "./calculators/profit-margin";
import { roasCalculator } from "./calculators/roas";
import { salesTaxCalculator } from "./calculators/sales-tax";
import { shopifyFeeCalculator } from "./calculators/shopify-fee";
import { shopifyProfitCalculator } from "./calculators/shopify-profit";
import { vatCalculator } from "./calculators/vat";
import { compoundInterestCalculator } from "./calculators/compound-interest";
import { loanEmiCalculator } from "./calculators/loan-emi";
import { mortgageCalculator } from "./calculators/mortgage";
import { loanComparisonCalculator } from "./calculators/loan-comparison";
import { creditCardPayoffCalculator } from "./calculators/credit-card-payoff";
import { savingsGoalCalculator } from "./calculators/savings-goal";
import { simpleInterestCalculator } from "./calculators/simple-interest";
import { sipCalculator } from "./calculators/sip";
import { roiCalculator } from "./calculators/roi";
import { inflationCalculator } from "./calculators/inflation";
import { ageCalculator } from "./calculators/age";
import { dateDifferenceCalculator } from "./calculators/date-difference";
import { timeDurationCalculator } from "./calculators/time-duration";
import { businessDaysCalculator } from "./calculators/business-days";
import { tipCalculator } from "./calculators/tip";
import { ratioCalculator } from "./calculators/ratio";
import { unitPriceCalculator } from "./calculators/unit-price";
import { gradeCalculator } from "./calculators/grade";
import { gpaCalculator } from "./calculators/gpa";
import { timeCardCalculator } from "./calculators/time-card";
import { concreteCalculator } from "./calculators/concrete";
import { paintCalculator } from "./calculators/paint";
import { tileCalculator } from "./calculators/tile";
import { flooringCalculator } from "./calculators/flooring";
import { gravelCalculator } from "./calculators/gravel";
import { mulchCalculator } from "./calculators/mulch";
import { drywallCalculator } from "./calculators/drywall";
import { fenceCalculator } from "./calculators/fence";
import { squareFootageCalculator } from "./calculators/square-footage";
import { paverCalculator } from "./calculators/paver";
import { roofingCalculator } from "./calculators/roofing";
import { deckBoardCalculator } from "./calculators/deck-board";
import { wallpaperCalculator } from "./calculators/wallpaper";
import { brickCalculator } from "./calculators/brick";
import { concreteBlockCalculator } from "./calculators/concrete-block";
import { mortarCalculator } from "./calculators/mortar";
import { insulationCalculator } from "./calculators/insulation";
import { asphaltCalculator } from "./calculators/asphalt";
import { topsoilCalculator } from "./calculators/topsoil";
import { raisedBedSoilCalculator } from "./calculators/raised-bed-soil";
import { lawnSeedCalculator } from "./calculators/lawn-seed";
import { sodCalculator } from "./calculators/sod";
import { poolVolumeCalculator } from "./calculators/pool-volume";
import { pondVolumeCalculator } from "./calculators/pond-volume";
import { compostCalculator } from "./calculators/compost";
import { electricityBillCalculator } from "./calculators/electricity-bill";
import { acElectricityCostCalculator } from "./calculators/ac-electricity-cost";
import { heaterElectricityCostCalculator } from "./calculators/heater-electricity-cost";
import { applianceCostComparisonCalculator } from "./calculators/appliance-cost-comparison";
import { kwhConsumptionCalculator } from "./calculators/kwh-consumption";
import { timeOfUseCostCalculator } from "./calculators/time-of-use-cost";
import { standbyPowerCostCalculator } from "./calculators/standby-power-cost";
import { heatPumpOperatingCostCalculator } from "./calculators/heat-pump-operating-cost";
import { ledEnergySavingsCalculator } from "./calculators/led-energy-savings";
import { batteryRuntimeCalculator } from "./calculators/battery-runtime";
import { generatorFuelCostCalculator } from "./calculators/generator-fuel-cost";
import { solarPaybackCalculator } from "./calculators/solar-payback";
import { solarPanelSizingCalculator } from "./calculators/solar-panel-sizing";
import { solarBatteryCapacityCalculator } from "./calculators/solar-battery-capacity";
import { powerBankCapacityCalculator } from "./calculators/power-bank-capacity";
import { evChargingCostCalculator } from "./calculators/ev-charging-cost";
import { evVsPetrolCostCalculator } from "./calculators/ev-vs-petrol-cost";
import { fuelCostCalculator } from "./calculators/fuel-cost";
import { carOwnershipCostCalculator } from "./calculators/car-ownership-cost";
import { fuelEconomyCalculator } from "./calculators/fuel-economy";
import { carLoanCalculator } from "./calculators/car-loan";
import { carLeaseCalculator } from "./calculators/car-lease";
import { carDepreciationCalculator } from "./calculators/car-depreciation";
import { evChargingTimeCalculator } from "./calculators/ev-charging-time";
import { evRangeCalculator } from "./calculators/ev-range";

export const calculators: CalculatorDefinition[] = [
  profitMarginCalculator,
  markupCalculator,
  roasCalculator,
  breakEvenCalculator,
  percentageCalculator,
  shopifyProfitCalculator,
  shopifyFeeCalculator,
  dropshippingProfitCalculator,
  productPricingCalculator,
  paymentProcessingFeeCalculator,
  marketplaceFeeCalculator,
  discountCalculator,
  breakEvenRoasCalculator,
  googleAdsRoiCalculator,
  facebookAdsCostCalculator,
  conversionRateCalculator,
  ctrCalculator,
  cpcCalculator,
  cpmCalculator,
  cpaCalculator,
  customerAcquisitionCostCalculator,
  customerLifetimeValueCalculator,
  adsenseRevenueCalculator,
  emailMarketingRoiCalculator,
  affiliateCommissionCalculator,
  freelanceHourlyRateCalculator,
  hourlyToAnnualSalaryCalculator,
  salesTaxCalculator,
  gstCalculator,
  vatCalculator,
  compoundInterestCalculator,
  loanEmiCalculator,
  mortgageCalculator,
  loanComparisonCalculator,
  creditCardPayoffCalculator,
  savingsGoalCalculator,
  simpleInterestCalculator,
  sipCalculator,
  roiCalculator,
  inflationCalculator,
  ageCalculator,
  dateDifferenceCalculator,
  timeDurationCalculator,
  businessDaysCalculator,
  tipCalculator,
  ratioCalculator,
  unitPriceCalculator,
  gradeCalculator,
  gpaCalculator,
  timeCardCalculator,
  concreteCalculator,
  paintCalculator,
  tileCalculator,
  flooringCalculator,
  gravelCalculator,
  mulchCalculator,
  drywallCalculator,
  fenceCalculator,
  squareFootageCalculator,
  paverCalculator,
  roofingCalculator,
  deckBoardCalculator,
  wallpaperCalculator,
  brickCalculator,
  concreteBlockCalculator,
  mortarCalculator,
  insulationCalculator,
  asphaltCalculator,
  topsoilCalculator,
  raisedBedSoilCalculator,
  lawnSeedCalculator,
  sodCalculator,
  poolVolumeCalculator,
  pondVolumeCalculator,
  compostCalculator,
  electricityBillCalculator,
  acElectricityCostCalculator,
  heaterElectricityCostCalculator,
  applianceCostComparisonCalculator,
  kwhConsumptionCalculator,
  timeOfUseCostCalculator,
  standbyPowerCostCalculator,
  heatPumpOperatingCostCalculator,
  ledEnergySavingsCalculator,
  batteryRuntimeCalculator,
  generatorFuelCostCalculator,
  solarPaybackCalculator,
  solarPanelSizingCalculator,
  solarBatteryCapacityCalculator,
  powerBankCapacityCalculator,
  evChargingCostCalculator,
  evVsPetrolCostCalculator,
  fuelCostCalculator,
  carOwnershipCostCalculator,
  fuelEconomyCalculator,
  carLoanCalculator,
  carLeaseCalculator,
  carDepreciationCalculator,
  evChargingTimeCalculator,
  evRangeCalculator,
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

export function recentlyAddedCalculators(): CalculatorDefinition[] {
  const registrationOrder = new Map(calculators.map((tool, index) => [tool.id, index]));
  return calculators
    .filter((tool) => tool.addedAt)
    .sort((a, b) => (b.addedAt || "").localeCompare(a.addedAt || "") || registrationOrder.get(b.id)! - registrationOrder.get(a.id)!);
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

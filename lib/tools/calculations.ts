import { calculateAdsenseRevenue } from "./calculation-functions/adsense-revenue";
import { calculateAffiliateCommission } from "./calculation-functions/affiliate-commission";
import { calculateBreakEven } from "./calculation-functions/break-even";
import { calculateBreakEvenRoas } from "./calculation-functions/break-even-roas";
import { calculateConversionRate } from "./calculation-functions/conversion-rate";
import { calculateCpa } from "./calculation-functions/cpa";
import { calculateCpc } from "./calculation-functions/cpc";
import { calculateCpm } from "./calculation-functions/cpm";
import { calculateCtr } from "./calculation-functions/ctr";
import { calculateCustomerAcquisitionCost } from "./calculation-functions/customer-acquisition-cost";
import { calculateCustomerLifetimeValue } from "./calculation-functions/customer-lifetime-value";
import { calculateDiscount } from "./calculation-functions/discount";
import { calculateDropshippingProfit } from "./calculation-functions/dropshipping-profit";
import { calculateEmailMarketingRoi } from "./calculation-functions/email-marketing-roi";
import { calculateFacebookAdsCost } from "./calculation-functions/facebook-ads-cost";
import { calculateFreelanceHourlyRate } from "./calculation-functions/freelance-hourly-rate";
import { calculateGoogleAdsRoi } from "./calculation-functions/google-ads-roi";
import { calculateGst } from "./calculation-functions/gst";
import { calculateHourlyToAnnualSalary } from "./calculation-functions/hourly-to-annual-salary";
import { calculateMarkup } from "./calculation-functions/markup";
import { calculateMarketplaceFee } from "./calculation-functions/marketplace-fee";
import { calculatePaymentProcessingFee } from "./calculation-functions/payment-processing-fee";
import { calculatePercentage } from "./calculation-functions/percentage";
import { calculateProductPricing } from "./calculation-functions/product-pricing";
import { calculateProfitMargin } from "./calculation-functions/profit-margin";
import { calculateRoas } from "./calculation-functions/roas";
import { calculateSalesTax } from "./calculation-functions/sales-tax";
import { calculateShopifyFee } from "./calculation-functions/shopify-fee";
import { calculateShopifyProfit } from "./calculation-functions/shopify-profit";
import { calculateVat } from "./calculation-functions/vat";
import { calculateCompoundInterest, calculateSavingsGoal, calculateSimpleInterest, calculateSip, calculateRoi, calculateInflation } from "./calculation-functions/growth";
import { calculateLoanEmi, calculateMortgage, calculateLoanComparison, calculateCreditCardPayoff } from "./calculation-functions/loans";
import { calculateAge, calculateDateDifference, calculateTimeDuration, calculateBusinessDays, calculateTimeCard } from "./calculation-functions/datetime";
import { calculateTip, calculateRatio, calculateUnitPrice, calculateGrade, calculateGpa } from "./calculation-functions/everyday";
import { calculateConcrete, calculateBulkMaterial, calculateAsphalt, calculateRaisedBedSoil, calculateCompost } from "./calculation-functions/bulk";
import { calculatePaint, calculateTile, calculateFlooring, calculateSquareFootage } from "./calculation-functions/surfaces";
import { calculateDrywall, calculateWallpaper, calculateInsulation } from "./calculation-functions/interiors";
import { calculateFence, calculatePaver, calculateRoofing, calculateDeckBoards } from "./calculation-functions/outdoors";
import { calculateMasonryUnits, calculateMortar } from "./calculation-functions/masonry";
import { calculateLawnSeed, calculateSod, calculatePoolVolume, calculatePondVolume } from "./calculation-functions/garden";
import {
  calculateAcElectricityCost,
  calculateApplianceCostComparison,
  calculateBatteryRuntime,
  calculateElectricityBill,
  calculateGeneratorFuelCost,
  calculateHeatPumpOperatingCost,
  calculateHeaterElectricityCost,
  calculateKwhConsumption,
  calculateLedEnergySavings,
  calculatePowerBankCapacity,
  calculateSolarBatteryCapacity,
  calculateSolarPanelSizing,
  calculateSolarPayback,
  calculateStandbyPowerCost,
  calculateTimeOfUseCost,
} from "./calculation-functions/energy";
import {
  calculateCarDepreciation,
  calculateCarLease,
  calculateCarLoan,
  calculateCarOwnershipCost,
  calculateEvChargingCost,
  calculateEvChargingTime,
  calculateEvRange,
  calculateEvVsPetrolCost,
  calculateFuelCost,
  calculateFuelEconomy,
} from "./calculation-functions/automotive";
import { parseCalculatorInputs, visibleCalculatorInputs } from "./input-engine";
import type { CalculationResult, CalculatorId, CalculatorRuntimeDefinition, ParsedInputValues, RawInputValues } from "./types";

export {
  calculateAdsenseRevenue,
  calculateAffiliateCommission,
  calculateBreakEven,
  calculateBreakEvenRoas,
  calculateConversionRate,
  calculateCpa,
  calculateCpc,
  calculateCpm,
  calculateCtr,
  calculateCustomerAcquisitionCost,
  calculateCustomerLifetimeValue,
  calculateDiscount,
  calculateDropshippingProfit,
  calculateEmailMarketingRoi,
  calculateFacebookAdsCost,
  calculateFreelanceHourlyRate,
  calculateGoogleAdsRoi,
  calculateGst,
  calculateHourlyToAnnualSalary,
  calculateMarkup,
  calculateMarketplaceFee,
  calculatePaymentProcessingFee,
  calculatePercentage,
  calculateProductPricing,
  calculateProfitMargin,
  calculateRoas,
  calculateSalesTax,
  calculateShopifyFee,
  calculateShopifyProfit,
  calculateVat,
  calculateCompoundInterest,
  calculateLoanEmi,
  calculateMortgage,
  calculateLoanComparison,
  calculateCreditCardPayoff,
  calculateSavingsGoal,
  calculateSimpleInterest,
  calculateSip,
  calculateRoi,
  calculateInflation,
  calculateAge,
  calculateDateDifference,
  calculateTimeDuration,
  calculateBusinessDays,
  calculateTip,
  calculateRatio,
  calculateUnitPrice,
  calculateGrade,
  calculateGpa,
  calculateTimeCard,
  calculateConcrete,
  calculatePaint,
  calculateTile,
  calculateFlooring,
  calculateBulkMaterial,
  calculateDrywall,
  calculateFence,
  calculateSquareFootage,
  calculatePaver,
  calculateRoofing,
  calculateDeckBoards,
  calculateWallpaper,
  calculateMasonryUnits,
  calculateMortar,
  calculateInsulation,
  calculateAsphalt,
  calculateRaisedBedSoil,
  calculateLawnSeed,
  calculateSod,
  calculatePoolVolume,
  calculatePondVolume,
  calculateCompost,
  calculateAcElectricityCost,
  calculateApplianceCostComparison,
  calculateBatteryRuntime,
  calculateElectricityBill,
  calculateGeneratorFuelCost,
  calculateHeatPumpOperatingCost,
  calculateHeaterElectricityCost,
  calculateKwhConsumption,
  calculateLedEnergySavings,
  calculatePowerBankCapacity,
  calculateSolarBatteryCapacity,
  calculateSolarPanelSizing,
  calculateSolarPayback,
  calculateStandbyPowerCost,
  calculateTimeOfUseCost,
  calculateCarDepreciation,
  calculateCarLease,
  calculateCarLoan,
  calculateCarOwnershipCost,
  calculateEvChargingCost,
  calculateEvChargingTime,
  calculateEvRange,
  calculateEvVsPetrolCost,
  calculateFuelCost,
  calculateFuelEconomy,
  parseCalculatorInputs,
  visibleCalculatorInputs,
};

const calculationFunctions: Record<CalculatorId, (values: ParsedInputValues) => CalculationResult> = {
  "profit-margin": calculateProfitMargin,
  markup: calculateMarkup,
  roas: calculateRoas,
  "break-even": calculateBreakEven,
  percentage: calculatePercentage,
  "shopify-profit": calculateShopifyProfit,
  "shopify-fee": calculateShopifyFee,
  "dropshipping-profit": calculateDropshippingProfit,
  "product-pricing": calculateProductPricing,
  "payment-processing-fee": calculatePaymentProcessingFee,
  "marketplace-fee": calculateMarketplaceFee,
  discount: calculateDiscount,
  "break-even-roas": calculateBreakEvenRoas,
  "google-ads-roi": calculateGoogleAdsRoi,
  "facebook-ads-cost": calculateFacebookAdsCost,
  "conversion-rate": calculateConversionRate,
  ctr: calculateCtr,
  cpc: calculateCpc,
  cpm: calculateCpm,
  cpa: calculateCpa,
  "customer-acquisition-cost": calculateCustomerAcquisitionCost,
  "customer-lifetime-value": calculateCustomerLifetimeValue,
  "adsense-revenue": calculateAdsenseRevenue,
  "email-marketing-roi": calculateEmailMarketingRoi,
  "affiliate-commission": calculateAffiliateCommission,
  "freelance-hourly-rate": calculateFreelanceHourlyRate,
  "hourly-to-annual-salary": calculateHourlyToAnnualSalary,
  "sales-tax": calculateSalesTax,
  gst: calculateGst,
  vat: calculateVat,
  "compound-interest": calculateCompoundInterest,
  "loan-emi": calculateLoanEmi,
  "mortgage": calculateMortgage,
  "loan-comparison": calculateLoanComparison,
  "credit-card-payoff": calculateCreditCardPayoff,
  "savings-goal": calculateSavingsGoal,
  "simple-interest": calculateSimpleInterest,
  "sip": calculateSip,
  "roi": calculateRoi,
  "inflation": calculateInflation,
  "age": calculateAge,
  "date-difference": calculateDateDifference,
  "time-duration": calculateTimeDuration,
  "business-days": calculateBusinessDays,
  "tip": calculateTip,
  "ratio": calculateRatio,
  "unit-price": calculateUnitPrice,
  "grade": calculateGrade,
  "gpa": calculateGpa,
  "time-card": calculateTimeCard,
  "concrete": calculateConcrete,
  "paint": calculatePaint,
  "tile": calculateTile,
  "flooring": calculateFlooring,
  "gravel": calculateBulkMaterial,
  "mulch": calculateBulkMaterial,
  "drywall": calculateDrywall,
  "fence": calculateFence,
  "square-footage": calculateSquareFootage,
  "paver": calculatePaver,
  "roofing": calculateRoofing,
  "deck-board": calculateDeckBoards,
  "wallpaper": calculateWallpaper,
  "brick": calculateMasonryUnits,
  "concrete-block": calculateMasonryUnits,
  "mortar": calculateMortar,
  "insulation": calculateInsulation,
  "asphalt": calculateAsphalt,
  "topsoil": calculateBulkMaterial,
  "raised-bed-soil": calculateRaisedBedSoil,
  "lawn-seed": calculateLawnSeed,
  "sod": calculateSod,
  "pool-volume": calculatePoolVolume,
  "pond-volume": calculatePondVolume,
  "compost": calculateCompost,
  "electricity-bill": calculateElectricityBill,
  "ac-electricity-cost": calculateAcElectricityCost,
  "heater-electricity-cost": calculateHeaterElectricityCost,
  "appliance-cost-comparison": calculateApplianceCostComparison,
  "kwh-consumption": calculateKwhConsumption,
  "time-of-use-cost": calculateTimeOfUseCost,
  "standby-power-cost": calculateStandbyPowerCost,
  "heat-pump-operating-cost": calculateHeatPumpOperatingCost,
  "led-energy-savings": calculateLedEnergySavings,
  "battery-runtime": calculateBatteryRuntime,
  "generator-fuel-cost": calculateGeneratorFuelCost,
  "solar-payback": calculateSolarPayback,
  "solar-panel-sizing": calculateSolarPanelSizing,
  "solar-battery-capacity": calculateSolarBatteryCapacity,
  "power-bank-capacity": calculatePowerBankCapacity,
  "ev-charging-cost": calculateEvChargingCost,
  "ev-vs-petrol-cost": calculateEvVsPetrolCost,
  "fuel-cost": calculateFuelCost,
  "car-ownership-cost": calculateCarOwnershipCost,
  "fuel-economy": calculateFuelEconomy,
  "car-loan": calculateCarLoan,
  "car-lease": calculateCarLease,
  "car-depreciation": calculateCarDepreciation,
  "ev-charging-time": calculateEvChargingTime,
  "ev-range": calculateEvRange,
};

export const calculationFunctionIds = Object.keys(calculationFunctions);

export function runCalculator(definition: CalculatorRuntimeDefinition, raw: RawInputValues): CalculationResult {
  const parsed = parseCalculatorInputs(definition, raw);
  if (Object.keys(parsed.errors).length > 0) return { errors: parsed.errors, results: [] };
  return calculationFunctions[definition.id](parsed.values);
}

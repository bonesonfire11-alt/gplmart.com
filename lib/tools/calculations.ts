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
};

export const calculationFunctionIds = Object.keys(calculationFunctions);

export function runCalculator(definition: CalculatorRuntimeDefinition, raw: RawInputValues): CalculationResult {
  const parsed = parseCalculatorInputs(definition, raw);
  if (Object.keys(parsed.errors).length > 0) return { errors: parsed.errors, results: [] };
  return calculationFunctions[definition.id](parsed.values);
}

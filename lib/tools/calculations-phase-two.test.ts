import { describe, expect, it } from "vitest";
import {
  calculateAdsenseRevenue,
  calculateAffiliateCommission,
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
  calculateMarketplaceFee,
  calculatePaymentProcessingFee,
  calculateProductPricing,
  calculateSalesTax,
  calculateShopifyFee,
  calculateShopifyProfit,
  calculateVat,
  runCalculator,
} from "./calculations";
import { calculators, getCalculatorById } from "./registry";
import type { CalculationResult, CalculatorId } from "./types";

function numeric(result: CalculationResult, label: string): number {
  const item = result.results.find((candidate) => candidate.label === label);
  if (!item || typeof item.value.value !== "number") throw new Error(`Missing numeric result: ${label}`);
  return item.value.value;
}

function expectValid(result: CalculationResult) {
  expect(result.errors).toEqual({});
  expect(result.results.length).toBeGreaterThan(0);
}

describe("phase-two registry integration", () => {
  it("registers 100 total calculators with unique ids", () => {
    expect(calculators).toHaveLength(100);
    expect(new Set(calculators.map((tool) => tool.id)).size).toBe(100);
    expect(new Set(calculators.map((tool) => `${tool.category}/${tool.slug}`)).size).toBe(100);
  });

  it("calculates valid default examples for every registered calculator", () => {
    for (const tool of calculators) {
      const defaults = Object.fromEntries(tool.inputs.map((input) => [input.id, input.defaultValue]));
      const result = runCalculator(tool, { ...defaults, ...tool.exampleValues });
      expect(result.errors, `${tool.id} example errors`).toEqual({});
      expect(result.results.length, `${tool.id} results`).toBeGreaterThan(0);
      expect(result.results.every((item) => item.value.value === null || item.value.value !== Number.NaN), `${tool.id} NaN result`).toBe(true);
    }
  });

  it("calculates every published calculator mode without hidden-input validation leaks", () => {
    for (const tool of calculators) {
      const modeInput = tool.inputs.find((input) => input.id === "mode" && input.type === "select");
      if (!modeInput || modeInput.type !== "select") continue;
      for (const option of modeInput.options) {
        const defaults = Object.fromEntries(tool.inputs.map((input) => [input.id, input.defaultValue]));
        const result = runCalculator(tool, { ...defaults, ...tool.exampleValues, mode: option.value });
        expect(result.errors, `${tool.id} mode ${option.value}`).toEqual({});
        expect(result.results.length, `${tool.id} mode ${option.value} results`).toBeGreaterThan(0);
      }
    }
  });

  it("exposes table or chart comparisons on advanced calculators where designed", () => {
    const advancedIds = ["shopify-profit", "shopify-fee", "dropshipping-profit", "product-pricing", "payment-processing-fee", "google-ads-roi", "facebook-ads-cost"];
    for (const id of advancedIds) {
      const tool = getCalculatorById(id as CalculatorId);
      const result = runCalculator(tool, { ...Object.fromEntries(tool.inputs.map((input) => [input.id, input.defaultValue])), ...tool.exampleValues });
      expect(result.table || result.chart, `${id} advanced output`).toBeTruthy();
    }
  });
});

describe("ecommerce calculators", () => {
  it("calculates Shopify monthly profit and break-even orders", () => {
    const result = calculateShopifyProfit({ orderValue: 85, ordersPerMonth: 120, productCost: 34, shippingCharged: 6, shippingCost: 8.5, packagingCost: 1.25, paymentFeePct: 2.9, paymentFixedFee: 0.3, shopifyPlanCost: 39, appCosts: 45, adCostPerOrder: 11 });
    expectValid(result);
    expect(numeric(result, "Monthly net profit")).toBeCloseTo(3913.32, 2);
    expect(numeric(result, "Profit per order")).toBeCloseTo(33.311, 3);
    expect(numeric(result, "Break-even orders per month")).toBeCloseTo(2.5217, 3);
    expect(result.chart?.bars.length).toBe(3);
  });

  it("keeps Shopify card, third-party and plan fees distinct", () => {
    const result = calculateShopifyFee({ orderAmount: 85, ordersPerMonth: 120, cardRatePct: 2.9, cardFixedFee: 0.3, thirdPartyFeePct: 0, monthlyPlanCost: 39 });
    expect(numeric(result, "Card processing fee")).toBeCloseTo(2.765, 3);
    expect(numeric(result, "Total Shopify cost per order")).toBeCloseTo(3.09, 3);
    expect(numeric(result, "Monthly Shopify cost")).toBeCloseTo(370.8, 2);
    expect(result.table?.rows.map((row) => row.label)).toEqual(["Basic", "Grow", "Advanced"]);
  });

  it("models expected dropshipping refunds and acquisition cost", () => {
    const result = calculateDropshippingProfit({ sellingPrice: 39.99, shippingCharged: 4.99, productCost: 13.5, supplierShipping: 5.75, paymentFeePct: 2.9, paymentFixedFee: 0.3, adCostPerOrder: 12, returnRatePct: 8, returnCostPerOrder: 7 });
    expect(numeric(result, "Expected profit per order")).toBeCloseTo(7.967, 3);
    expect(numeric(result, "Maximum break-even ad cost")).toBeCloseTo(19.967, 3);
    expect(numeric(result, "Expected retained revenue")).toBeCloseTo(41.3816, 3);
  });

  it("reverse-calculates product price for target margin after payment fees", () => {
    const result = calculateProductPricing({ mode: "target-margin", productCost: 18, shippingCost: 4.25, otherCost: 1.5, targetPct: 35, paymentFeePct: 2.9, paymentFixedFee: 0.3, competitorPrice: 49.99 });
    expect(numeric(result, "Required selling price")).toBeCloseTo(38.7279, 3);
    expect(numeric(result, "Resulting margin")).toBeCloseTo(35, 5);
    expect(numeric(result, "Price vs competitor")).toBeCloseTo(-22.529, 2);
  });

  it("rejects impossible product margin targets", () => {
    expect(calculateProductPricing({ mode: "target-margin", productCost: 10, shippingCost: 0, otherCost: 0, targetPct: 95, paymentFeePct: 10, paymentFixedFee: 0 }).errors.targetPct).toMatch(/impossible/);
  });

  it("calculates payment fees and gross-up charges distinctly", () => {
    const deduct = calculatePaymentProcessingFee({ mode: "deduct", amount: 100, feePct: 2.9, fixedFee: 0.3, monthlyTransactions: 250 });
    expect(numeric(deduct, "Processing fee")).toBeCloseTo(3.2);
    expect(numeric(deduct, "Net received")).toBeCloseTo(96.8);
    expect(numeric(deduct, "Monthly fees at entered volume")).toBeCloseTo(800);
    const grossUp = calculatePaymentProcessingFee({ mode: "gross-up", amount: 100, feePct: 2.9, fixedFee: 0.3 });
    expect(numeric(grossUp, "Amount to charge")).toBeCloseTo(103.2956, 3);
    expect(numeric(grossUp, "Net received")).toBeCloseTo(100, 5);
  });

  it("calculates marketplace profit after platform and seller costs", () => {
    const result = calculateMarketplaceFee({ itemPrice: 32, shippingCharged: 5.99, productCost: 12, fulfillmentCost: 6.25, referralFeePct: 15, closingFee: 0.3, paymentFeePct: 2.5, paymentFixedFee: 0.25, advertisingCost: 3.75 });
    expect(numeric(result, "Marketplace and payment fees")).toBeCloseTo(7.19825, 4);
    expect(numeric(result, "Estimated profit per sale")).toBeCloseTo(8.79175, 4);
    expect(numeric(result, "Profit margin")).toBeCloseTo(23.142, 2);
  });

  it("calculates percentage discounts, savings, tax and rejects over-discounts", () => {
    const result = calculateDiscount({ mode: "percent", originalPrice: 79.99, percentDiscountValue: 20, quantity: 2, taxRatePct: 8.25 });
    expect(numeric(result, "Sale price per unit")).toBeCloseTo(63.992, 3);
    expect(numeric(result, "Total savings")).toBeCloseTo(31.996, 3);
    expect(numeric(result, "Final total")).toBeCloseTo(138.5427, 3);
    expect(calculateDiscount({ mode: "fixed", originalPrice: 20, fixedDiscountValue: 25, quantity: 1 }).errors.fixedDiscountValue).toMatch(/cannot be greater/);
  });
});

describe("marketing calculators", () => {
  it("calculates break-even and target-profit ROAS plus maximum CPA", () => {
    const result = calculateBreakEvenRoas({ grossMarginPct: 45, targetProfitMarginPct: 15, averageOrderValue: 85, currentRoas: 3.2 });
    expect(numeric(result, "Break-even ROAS")).toBeCloseTo(2.2222, 3);
    expect(numeric(result, "Target-profit ROAS")).toBeCloseTo(3.3333, 3);
    expect(numeric(result, "Maximum break-even CPA")).toBeCloseTo(38.25);
    expect(numeric(result, "Current ROAS vs break-even")).toBeCloseTo(44, 1);
  });

  it("keeps Google Ads ROI separate from ROAS", () => {
    const result = calculateGoogleAdsRoi({ adSpend: 2000, averageCpc: 1.8, conversionRatePct: 4, averageOrderValue: 95, grossMarginPct: 42 });
    expect(numeric(result, "ROAS")).toBeCloseTo(2.1111, 3);
    expect(numeric(result, "Ad-spend ROI")).toBeCloseTo(-11.3333, 2);
    expect(numeric(result, "Cost per conversion")).toBeCloseTo(45, 1);
    const zero = calculateGoogleAdsRoi({ adSpend: 2000, averageCpc: 1.8, conversionRatePct: 0, averageOrderValue: 95, grossMarginPct: 42 });
    expect(zero.errors).toEqual({});
    expect(numeric(zero, "Ad-spend ROI")).toBeCloseTo(-100);
    expect(zero.results.find((item) => item.label === "Cost per conversion")?.value.value).toBeNull();
  });

  it("estimates Facebook click and result costs through the delivery chain", () => {
    const result = calculateFacebookAdsCost({ budget: 1500, cpm: 12, ctrPct: 1.8, conversionRatePct: 3.5 });
    expect(numeric(result, "Estimated impressions")).toBeCloseTo(125000);
    expect(numeric(result, "Estimated clicks")).toBeCloseTo(2250);
    expect(numeric(result, "Estimated cost per result")).toBeCloseTo(19.0476, 2);
  });

  it("calculates and reverse-plans conversion rates", () => {
    expect(numeric(calculateConversionRate({ mode: "rate", conversions: 72, visitors: 2400 }), "Conversion rate")).toBeCloseTo(3);
    expect(numeric(calculateConversionRate({ mode: "conversions-needed", visitors: 2400, targetRatePct: 3 }), "Conversions needed")).toBeCloseTo(72);
    expect(numeric(calculateConversionRate({ mode: "visitors-needed", conversionGoal: 100, targetRatePct: 3 }), "Visitors needed")).toBeCloseTo(3333.333, 1);
    expect(calculateConversionRate({ mode: "rate", conversions: 1, visitors: 0 }).errors.visitors).toMatch(/greater than zero/);
  });

  it("calculates and reverse-plans CTR", () => {
    expect(numeric(calculateCtr({ mode: "rate", clicks: 120, impressions: 12500 }), "Click-through rate")).toBeCloseTo(0.96);
    expect(numeric(calculateCtr({ mode: "clicks-needed", impressions: 12500, targetCtrPct: 1.5 }), "Clicks needed")).toBeCloseTo(187.5);
    expect(numeric(calculateCtr({ mode: "impressions-needed", clicks: 1000, targetCtrPct: 2 }), "Impressions needed")).toBeCloseTo(50000);
  });

  it("calculates and reverse-plans CPC", () => {
    expect(numeric(calculateCpc({ mode: "rate", spend: 1000, clicks: 620 }), "Cost per click")).toBeCloseTo(1.6129, 3);
    expect(numeric(calculateCpc({ mode: "budget", clicks: 1000, targetCpc: 1.65 }), "Budget needed")).toBeCloseTo(1650);
    expect(numeric(calculateCpc({ mode: "clicks", spend: 1000, targetCpc: 2 }), "Estimated clicks")).toBeCloseTo(500);
  });

  it("calculates and reverse-plans CPM", () => {
    expect(numeric(calculateCpm({ mode: "rate", spend: 1200, impressions: 150000 }), "CPM")).toBeCloseTo(8);
    expect(numeric(calculateCpm({ mode: "budget", impressions: 1000000, targetCpm: 10 }), "Budget needed")).toBeCloseTo(10000);
    expect(numeric(calculateCpm({ mode: "impressions", spend: 1000, targetCpm: 10 }), "Estimated impressions")).toBeCloseTo(100000);
  });

  it("calculates CPA while keeping it distinct from broader CAC", () => {
    const result = calculateCpa({ mode: "rate", spend: 2500, conversions: 72, comparisonCpa: 35 });
    expect(numeric(result, "Cost per acquisition")).toBeCloseTo(34.7222, 2);
    expect(numeric(result, "CPA vs target")).toBeCloseTo(-0.7937, 2);
    expect(numeric(calculateCpa({ mode: "budget", conversions: 100, targetCpa: 35 }), "Budget needed")).toBeCloseTo(3500);
  });

  it("calculates blended CAC and first-order coverage", () => {
    const result = calculateCustomerAcquisitionCost({ marketingSpend: 18000, salesSpend: 9000, newCustomers: 160, periodMonths: 3, firstPurchaseGrossProfit: 28 });
    expect(numeric(result, "Customer acquisition cost")).toBeCloseTo(168.75);
    expect(numeric(result, "Monthly acquisition spend")).toBeCloseTo(9000);
    expect(numeric(result, "First-purchase gross profit coverage")).toBeCloseTo(16.5926, 2);
    expect(calculateCustomerAcquisitionCost({ marketingSpend: 0, salesSpend: 0, newCustomers: 10, periodMonths: 1 }).errors.marketingSpend).toMatch(/greater than zero/);
  });

  it("calculates revenue CLV, profit CLV and LTV:CAC separately", () => {
    const result = calculateCustomerLifetimeValue({ averageOrderValue: 75, purchasesPerYear: 2.4, customerLifespanYears: 3, grossMarginPct: 55, serviceCostPerCustomerYear: 8, cac: 90 });
    expect(numeric(result, "Revenue lifetime value")).toBeCloseTo(540);
    expect(numeric(result, "Gross-profit lifetime value")).toBeCloseTo(273);
    expect(numeric(result, "LTV:CAC ratio")).toBeCloseTo(3.0333, 3);
  });

  it("estimates AdSense revenue and RPM without treating it as a guarantee", () => {
    const result = calculateAdsenseRevenue({ pageviewsPerDay: 12000, adsPerPage: 3, viewabilityPct: 70, ctrPct: 0.8, cpc: 0.22, daysPerMonth: 30 });
    expect(numeric(result, "Estimated daily revenue")).toBeCloseTo(44.352, 3);
    expect(numeric(result, "Estimated monthly revenue")).toBeCloseTo(1330.56, 2);
    expect(numeric(result, "Page RPM")).toBeCloseTo(3.696, 3);
  });

  it("calculates email ROI using gross profit rather than revenue alone", () => {
    const result = calculateEmailMarketingRoi({ subscribers: 18000, sendsPerMonth: 8, openRatePct: 38, clickRatePct: 3, conversionRatePct: 4, averageOrderValue: 82, monthlyCost: 450, grossMarginPct: 48 });
    expect(numeric(result, "Monthly attributed revenue")).toBeCloseTo(14169.6, 1);
    expect(numeric(result, "Net profit after email cost")).toBeCloseTo(6351.408, 2);
    expect(numeric(result, "Email marketing ROI")).toBeCloseTo(1411.424, 1);
  });
});

describe("business and finance calculators", () => {
  it("calculates affiliate payouts for percentage, fixed and recurring structures", () => {
    const result = calculateAffiliateCommission({ mode: "percentage", saleAmount: 120, salesCount: 25, commissionRatePct: 30, fixedCommission: 35, recurringMonths: 8 });
    expect(numeric(result, "Commission per sale")).toBeCloseTo(36);
    expect(numeric(result, "Total commission payout")).toBeCloseTo(900);
    const recurring = calculateAffiliateCommission({ mode: "recurring-percentage", saleAmount: 40, salesCount: 10, commissionRatePct: 25, fixedCommission: 0, recurringMonths: 8 });
    expect(numeric(recurring, "Commission per recurring customer")).toBeCloseTo(80);
    const fixed = calculateAffiliateCommission({ mode: "fixed", saleAmount: 120, salesCount: 4, fixedCommission: 35 });
    expect(fixed.errors).toEqual({});
    expect(numeric(fixed, "Total commission payout")).toBeCloseTo(140);
  });

  it("calculates freelance rates from realistic billable capacity", () => {
    const result = calculateFreelanceHourlyRate({ desiredAnnualIncome: 85000, annualBusinessExpenses: 9000, taxReservePct: 25, billableHoursPerWeek: 24, workingWeeksPerYear: 46, profitBufferPct: 15 });
    expect(numeric(result, "Billable hours per year")).toBeCloseTo(1104);
    expect(numeric(result, "Required hourly rate")).toBeCloseTo(127.431, 2);
    expect(numeric(result, "Naive salary conversion rate")).toBeCloseTo(40.865, 2);
  });

  it("converts hourly pay to gross annual and periodic salary", () => {
    const result = calculateHourlyToAnnualSalary({ hourlyRate: 32.5, hoursPerWeek: 40, weeksPerYear: 52 });
    expect(numeric(result, "Annual gross pay")).toBeCloseTo(67600);
    expect(numeric(result, "Monthly gross pay")).toBeCloseTo(5633.333, 2);
    expect(numeric(result, "Biweekly gross pay")).toBeCloseTo(2600);
  });

  it("adds and reverses sales tax correctly", () => {
    const add = calculateSalesTax({ mode: "exclusive", amount: 120, taxRatePct: 8.25 });
    expect(numeric(add, "Sales tax amount")).toBeCloseTo(9.9);
    expect(numeric(add, "Total including tax")).toBeCloseTo(129.9);
    const reverse = calculateSalesTax({ mode: "inclusive", amount: 129.9, taxRatePct: 8.25 });
    expect(numeric(reverse, "Pre-tax amount")).toBeCloseTo(120, 5);
    expect(numeric(reverse, "Sales tax amount")).toBeCloseTo(9.9, 5);
  });

  it("calculates GST output tax, input credit and net payable", () => {
    const result = calculateGst({ mode: "exclusive", salesAmount: 5000, salesGstRatePct: 10, purchaseAmount: 1800, purchaseGstRatePct: 10 });
    expect(numeric(result, "Output GST on sales")).toBeCloseTo(500);
    expect(numeric(result, "Input GST credit")).toBeCloseTo(180);
    expect(numeric(result, "Net GST payable")).toBeCloseTo(320);
    const inclusive = calculateGst({ mode: "inclusive", salesAmount: 5500, salesGstRatePct: 10, purchaseAmount: 1980, purchaseGstRatePct: 10 });
    expect(numeric(inclusive, "Output GST on sales")).toBeCloseTo(500, 5);
  });

  it("adds and reverses VAT without confusing VAT rate with VAT share", () => {
    const add = calculateVat({ mode: "exclusive", amount: 250, vatRatePct: 20 });
    expect(numeric(add, "VAT amount")).toBeCloseTo(50);
    expect(numeric(add, "Gross amount")).toBeCloseTo(300);
    const reverse = calculateVat({ mode: "inclusive", amount: 300, vatRatePct: 20 });
    expect(numeric(reverse, "Net amount")).toBeCloseTo(250);
    expect(numeric(reverse, "VAT share of gross")).toBeCloseTo(16.6667, 2);
  });
});

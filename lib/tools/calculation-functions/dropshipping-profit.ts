import type { CalculationResult, ParsedInputValues } from "../types";
import { finitePositive, invalid, money, nonNegativeErrors, num, percent, validRate } from "./helpers";

export function calculateDropshippingProfit(values: ParsedInputValues): CalculationResult {
  const price = num(values, "sellingPrice");
  if (!finitePositive(price)) return invalid({ sellingPrice: "Selling price must be greater than zero." });
  const common = nonNegativeErrors(values, ["shippingCharged", "productCost", "supplierShipping", "paymentFixedFee", "adCostPerOrder", "returnCostPerOrder"]);
  if (Object.keys(common).length) return invalid(common);
  const paymentPct = num(values, "paymentFeePct");
  const returnRate = num(values, "returnRatePct");
  if (!validRate(paymentPct)) return invalid({ paymentFeePct: "Payment fee rate must be at least 0% and below 100%." });
  if (!validRate(returnRate, true)) return invalid({ returnRatePct: "Return rate must be between 0% and 100%." });

  const grossRevenue = price + num(values, "shippingCharged");
  const expectedRevenue = grossRevenue * (1 - returnRate / 100);
  const paymentFee = grossRevenue * (paymentPct / 100) + num(values, "paymentFixedFee");
  const productAndShipping = num(values, "productCost") + num(values, "supplierShipping");
  const expectedReturnCost = (returnRate / 100) * num(values, "returnCostPerOrder");
  const preAdProfit = expectedRevenue - productAndShipping - paymentFee - expectedReturnCost;
  const adCost = num(values, "adCostPerOrder");
  const profit = preAdProfit - adCost;
  const margin = expectedRevenue === 0 ? null : (profit / expectedRevenue) * 100;
  const adRoi = adCost === 0 ? null : (profit / adCost) * 100;
  const rows = [0, 6, 12, 18, 24].map((cpa) => ({
    label: `${cpa} ad cost per order`,
    values: [money(cpa), money(preAdProfit - cpa), percent(expectedRevenue === 0 ? null : ((preAdProfit - cpa) / expectedRevenue) * 100)],
  }));

  return {
    errors: {},
    results: [
      { label: "Expected profit per order", value: money(profit), primary: true, tone: profit >= 0 ? "positive" : "negative", help: "Includes the expected cost of the entered refund or return rate." },
      { label: "Expected profit margin", value: percent(margin), primary: true, help: "Profit divided by revenue retained after expected returns." },
      { label: "Maximum break-even ad cost", value: money(preAdProfit), help: "The most you can spend to acquire one order before it becomes loss-making under these assumptions." },
      { label: "Return on ad cost", value: percent(adRoi), help: "Profit divided by ad cost per order. This is not ROAS." },
      { label: "Expected retained revenue", value: money(expectedRevenue) },
    ],
    note: "The refund model is an expected-value simplification: retained revenue is reduced by the return rate while product cost, outbound shipping and payment fees are treated as unrecovered. Adjust the return-cost input for handling, resale value or supplier recoveries.",
    table: { caption: "Profit at different acquisition costs", columns: ["Scenario", "Ad cost", "Profit", "Margin"], rows },
    chart: {
      title: "Expected order economics",
      bars: [
        { label: "Retained revenue", value: expectedRevenue, display: money(expectedRevenue) },
        { label: "Product and shipping", value: productAndShipping, display: money(productAndShipping) },
        { label: "Ad cost", value: adCost, display: money(adCost) },
        { label: "Profit", value: profit, display: money(profit) },
      ],
    },
  };
}

import type { CalculationResult, ParsedInputValues } from "../types";
import { finitePositive, invalid, money, nonNegativeErrors, num, numberValue, percent, validRate } from "./helpers";

export function calculateShopifyProfit(values: ParsedInputValues): CalculationResult {
  const orderValue = num(values, "orderValue");
  const orders = num(values, "ordersPerMonth");
  if (!finitePositive(orderValue)) return invalid({ orderValue: "Average order value must be greater than zero." });
  if (!finitePositive(orders)) return invalid({ ordersPerMonth: "Monthly orders must be greater than zero." });
  const common = nonNegativeErrors(values, ["productCost", "shippingCharged", "shippingCost", "packagingCost", "paymentFixedFee", "shopifyPlanCost", "appCosts", "adCostPerOrder"]);
  if (Object.keys(common).length) return invalid(common);
  const paymentPct = num(values, "paymentFeePct");
  if (!validRate(paymentPct)) return invalid({ paymentFeePct: "Payment fee rate must be at least 0% and below 100%." });

  const grossPerOrder = orderValue + num(values, "shippingCharged");
  const paymentFee = grossPerOrder * (paymentPct / 100) + num(values, "paymentFixedFee");
  const fulfillmentCost = num(values, "productCost") + num(values, "shippingCost") + num(values, "packagingCost");
  const adCost = num(values, "adCostPerOrder");
  const profitPerOrder = grossPerOrder - fulfillmentCost - paymentFee - adCost;
  const monthlyRevenue = grossPerOrder * orders;
  const fixedMonthlyCosts = num(values, "shopifyPlanCost") + num(values, "appCosts");
  const monthlyProfit = profitPerOrder * orders - fixedMonthlyCosts;
  const monthlyCosts = monthlyRevenue - monthlyProfit;
  const margin = (monthlyProfit / monthlyRevenue) * 100;
  const breakEvenOrders = profitPerOrder > 0 ? fixedMonthlyCosts / profitPerOrder : null;

  return {
    errors: {},
    results: [
      { label: "Monthly net profit", value: money(monthlyProfit), primary: true, tone: monthlyProfit >= 0 ? "positive" : "negative", help: "Revenue after product, fulfillment, payment, app, plan and advertising inputs." },
      { label: "Profit per order", value: money(profitPerOrder), primary: true, help: "Per-order profit before monthly plan and app costs." },
      { label: "Net profit margin", value: percent(margin), help: "Monthly net profit divided by monthly revenue." },
      { label: "Monthly revenue", value: money(monthlyRevenue) },
      { label: "Break-even orders per month", value: numberValue(breakEvenOrders, 2), help: profitPerOrder > 0 ? "Orders needed to cover the entered monthly plan and app costs." : "Not available because each order loses money before fixed costs." },
    ],
    note: "This is an editable planning model, not a Shopify settlement report. Confirm your actual plan, payment method, card mix, apps, shipping labels, refunds and tax treatment inside Shopify and your payment provider.",
    table: {
      caption: "Shopify profit breakdown",
      columns: ["Measure", "Per order", "Monthly"],
      rows: [
        { label: "Customer revenue", values: [money(grossPerOrder), money(monthlyRevenue)] },
        { label: "Product and fulfillment cost", values: [money(fulfillmentCost), money(fulfillmentCost * orders)] },
        { label: "Payment processing", values: [money(paymentFee), money(paymentFee * orders)] },
        { label: "Advertising cost", values: [money(adCost), money(adCost * orders)] },
        { label: "Shopify plan and apps", values: [money(fixedMonthlyCosts / orders), money(fixedMonthlyCosts)] },
        { label: "Net profit", values: [money(profitPerOrder - fixedMonthlyCosts / orders), money(monthlyProfit)] },
      ],
    },
    chart: {
      title: "Monthly revenue use",
      bars: [
        { label: "Revenue", value: monthlyRevenue, display: money(monthlyRevenue) },
        { label: "Costs", value: monthlyCosts, display: money(monthlyCosts) },
        { label: "Net profit", value: monthlyProfit, display: money(monthlyProfit) },
      ],
    },
  };
}

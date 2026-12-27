import type { CalculationResult, ParsedInputValues } from "../types";
import { finiteNonNegative, finitePositive, invalid, money, num, percent, validRate } from "./helpers";

export function calculateShopifyFee(values: ParsedInputValues): CalculationResult {
  const orderAmount = num(values, "orderAmount");
  const orders = num(values, "ordersPerMonth");
  const cardPct = num(values, "cardRatePct");
  const cardFixed = num(values, "cardFixedFee");
  const thirdPct = num(values, "thirdPartyFeePct");
  const planCost = num(values, "monthlyPlanCost");
  if (!finitePositive(orderAmount)) return invalid({ orderAmount: "Order amount must be greater than zero." });
  if (!finitePositive(orders)) return invalid({ ordersPerMonth: "Monthly orders must be greater than zero." });
  if (!validRate(cardPct)) return invalid({ cardRatePct: "Card rate must be at least 0% and below 100%." });
  if (!validRate(thirdPct)) return invalid({ thirdPartyFeePct: "Third-party fee rate must be at least 0% and below 100%." });
  if (!finiteNonNegative(cardFixed)) return invalid({ cardFixedFee: "Fixed card fee cannot be negative." });
  if (!finiteNonNegative(planCost)) return invalid({ monthlyPlanCost: "Monthly plan cost cannot be negative." });

  const cardFee = orderAmount * (cardPct / 100) + cardFixed;
  const thirdPartyFee = orderAmount * (thirdPct / 100);
  const planPerOrder = planCost / orders;
  const totalPerOrder = cardFee + thirdPartyFee + planPerOrder;
  const monthlyCost = totalPerOrder * orders;
  const effectiveRate = (totalPerOrder / orderAmount) * 100;
  const netPayout = orderAmount - totalPerOrder;
  const useThirdPartyRates = thirdPct > 0;
  const publishedPlans = [
    { label: "Basic", card: 2.9, fixed: 0.3, third: 2, monthly: 39 },
    { label: "Grow", card: 2.7, fixed: 0.3, third: 1, monthly: 105 },
    { label: "Advanced", card: 2.5, fixed: 0.3, third: 0.6, monthly: 399 },
  ];
  const rows = publishedPlans.map((plan) => {
    const perOrder = orderAmount * (plan.card / 100) + plan.fixed + (useThirdPartyRates ? orderAmount * (plan.third / 100) : 0) + plan.monthly / orders;
    return { label: plan.label, values: [money(perOrder), money(perOrder * orders), percent((perOrder / orderAmount) * 100)] };
  });

  return {
    errors: {},
    results: [
      { label: "Total Shopify cost per order", value: money(totalPerOrder), primary: true, help: "Card processing, any entered third-party transaction fee and monthly plan cost spread across orders." },
      { label: "Effective fee rate", value: percent(effectiveRate), primary: true, help: "Total per-order platform cost divided by the order amount." },
      { label: "Net payout before other costs", value: money(netPayout), tone: netPayout >= 0 ? "positive" : "negative" },
      { label: "Monthly Shopify cost", value: money(monthlyCost), help: "Per-order fees for the entered volume plus the monthly plan cost." },
      { label: "Card processing fee", value: money(cardFee) },
      { label: "Third-party transaction fee", value: money(thirdPartyFee) },
    ],
    note: "Enter zero for the third-party transaction fee when orders are processed only through Shopify Payments and no third-party fee applies. Rates vary by plan, market, payment method and billing terms; edit every assumption before relying on the result.",
    table: {
      caption: "Published US plan-rate comparison at your volume",
      columns: ["Plan", "Cost per order", "Monthly cost", "Effective rate"],
      rows,
    },
  };
}

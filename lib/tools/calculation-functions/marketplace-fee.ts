import type { CalculationResult, ParsedInputValues } from "../types";
import { finitePositive, invalid, money, nonNegativeErrors, num, percent, validRate } from "./helpers";

export function calculateMarketplaceFee(values: ParsedInputValues): CalculationResult {
  const itemPrice = num(values, "itemPrice");
  if (!finitePositive(itemPrice)) return invalid({ itemPrice: "Item price must be greater than zero." });
  const common = nonNegativeErrors(values, ["shippingCharged", "productCost", "fulfillmentCost", "closingFee", "paymentFixedFee", "advertisingCost"]);
  if (Object.keys(common).length) return invalid(common);
  const referralPct = num(values, "referralFeePct");
  const paymentPct = num(values, "paymentFeePct");
  if (!validRate(referralPct)) return invalid({ referralFeePct: "Referral fee must be at least 0% and below 100%." });
  if (!validRate(paymentPct)) return invalid({ paymentFeePct: "Payment fee must be at least 0% and below 100%." });

  const customerPays = itemPrice + num(values, "shippingCharged");
  const referralFee = customerPays * (referralPct / 100);
  const paymentFee = customerPays * (paymentPct / 100) + num(values, "paymentFixedFee");
  const marketplaceFees = referralFee + paymentFee + num(values, "closingFee");
  const netProceeds = customerPays - marketplaceFees;
  const productAndFulfillment = num(values, "productCost") + num(values, "fulfillmentCost");
  const profit = netProceeds - productAndFulfillment - num(values, "advertisingCost");
  const margin = (profit / customerPays) * 100;
  const effectiveTakeRate = (marketplaceFees / customerPays) * 100;
  const rows = [8, 12, 15, 20].map((rate) => {
    const scenarioMarketplaceFees = customerPays * (rate / 100) + paymentFee + num(values, "closingFee");
    const scenarioProfit = customerPays - scenarioMarketplaceFees - productAndFulfillment - num(values, "advertisingCost");
    return { label: `${rate}% referral fee`, values: [money(scenarioMarketplaceFees), money(scenarioProfit), percent((scenarioProfit / customerPays) * 100)] };
  });

  return {
    errors: {},
    results: [
      { label: "Estimated profit per sale", value: money(profit), primary: true, tone: profit >= 0 ? "positive" : "negative", help: "Customer payment minus marketplace, payment, product, fulfillment and advertising inputs." },
      { label: "Profit margin", value: percent(margin), primary: true },
      { label: "Marketplace and payment fees", value: money(marketplaceFees), help: "Referral, closing and processing fees before product or fulfillment costs." },
      { label: "Effective fee rate", value: percent(effectiveTakeRate), help: "Marketplace and payment fees divided by the customer payment." },
      { label: "Net proceeds before seller costs", value: money(netProceeds) },
    ],
    note: "Marketplace fee rules vary by category, seller plan, shipping treatment, promotions and tax rules. Enter the rates shown in your marketplace fee preview rather than relying on generic category averages.",
    table: { caption: "Profit under different referral rates", columns: ["Scenario", "Marketplace fees", "Profit", "Margin"], rows },
  };
}

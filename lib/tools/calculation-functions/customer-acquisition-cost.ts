import type { CalculationResult, ParsedInputValues } from "../types";
import { finiteNonNegative, finitePositive, invalid, money, numberValue, num, optionalNum, percent } from "./helpers";

export function calculateCustomerAcquisitionCost(values: ParsedInputValues): CalculationResult {
  const marketingSpend = num(values, "marketingSpend");
  const salesSpend = num(values, "salesSpend");
  const customers = num(values, "newCustomers");
  const months = num(values, "periodMonths");
  const firstPurchaseProfit = optionalNum(values, "firstPurchaseGrossProfit");
  if (!finiteNonNegative(marketingSpend)) return invalid({ marketingSpend: "Marketing spend cannot be negative." });
  if (!finiteNonNegative(salesSpend)) return invalid({ salesSpend: "Sales spend cannot be negative." });
  if (!finitePositive(customers)) return invalid({ newCustomers: "New customers must be greater than zero because CAC divides by them." });
  if (!finitePositive(months)) return invalid({ periodMonths: "Period length must be greater than zero." });
  if (firstPurchaseProfit !== undefined && (!Number.isFinite(firstPurchaseProfit) || firstPurchaseProfit < 0)) return invalid({ firstPurchaseGrossProfit: "First-purchase gross profit must be a valid non-negative amount or left blank." });
  if (marketingSpend + salesSpend === 0) return invalid({ marketingSpend: "Enter marketing or sales spend greater than zero." });

  const totalSpend = marketingSpend + salesSpend;
  const cac = totalSpend / customers;
  const monthlySpend = totalSpend / months;
  const monthlyCustomers = customers / months;
  const firstPurchaseCoverage = firstPurchaseProfit === undefined ? null : (firstPurchaseProfit / cac) * 100;
  const firstPurchaseGap = firstPurchaseProfit === undefined ? null : firstPurchaseProfit - cac;
  const rows = [60, 80, 100, 120].map((count) => ({ label: `${count} customers`, values: [money(totalSpend / count), numberValue(count / months, 1)] }));

  return {
    errors: {},
    results: [
      { label: "Customer acquisition cost", value: money(cac), primary: true, help: "Total sales and marketing acquisition cost divided by new customers." },
      { label: "Monthly acquisition spend", value: money(monthlySpend), primary: true },
      { label: "New customers per month", value: numberValue(monthlyCustomers, 2) },
      ...(firstPurchaseCoverage === null ? [] : [
        { label: "First-purchase gross profit coverage", value: percent(firstPurchaseCoverage), tone: firstPurchaseCoverage >= 100 ? "positive" as const : "negative" as const, help: "First-purchase gross profit divided by CAC." },
        { label: "First-purchase profit minus CAC", value: money(firstPurchaseGap), tone: (firstPurchaseGap ?? 0) >= 0 ? "positive" as const : "negative" as const },
      ]),
    ],
    note: "CAC is a blended business metric over a defined period. It differs from campaign CPA because it can include sales salaries, marketing salaries, software, creative production and all channels. Use consistent cost inclusions when comparing periods.",
    table: { caption: "CAC sensitivity to customer volume", columns: ["Customers", "CAC", "Customers per month"], rows },
  };
}

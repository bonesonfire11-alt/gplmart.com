import type { CalculationResult, ParsedInputValues } from "../types";
import { finiteNonNegative, finitePositive, invalid, money, num, percent, validRate } from "./helpers";

export function calculateAffiliateCommission(values: ParsedInputValues): CalculationResult {
  const mode = String(values.mode ?? "percentage");
  const saleAmount = num(values, "saleAmount");
  const salesCount = num(values, "salesCount");
  const rate = num(values, "commissionRatePct");
  const fixed = num(values, "fixedCommission");
  const months = num(values, "recurringMonths");
  if (!finitePositive(saleAmount)) return invalid({ saleAmount: mode === "recurring-percentage" ? "Monthly sale amount must be greater than zero." : "Sale amount must be greater than zero." });
  if (!finitePositive(salesCount)) return invalid({ salesCount: "Number of sales or referrals must be greater than zero." });
  if (mode !== "fixed" && !validRate(rate)) return invalid({ commissionRatePct: "Commission rate must be at least 0% and below 100%." });
  if (!finiteNonNegative(fixed) && mode === "fixed") return invalid({ fixedCommission: "Fixed commission cannot be negative." });
  if (!finitePositive(months) && mode === "recurring-percentage") return invalid({ recurringMonths: "Recurring months must be greater than zero." });

  const commissionPerSale = mode === "fixed" ? fixed : saleAmount * (rate / 100);
  const commissionPerRecurringCustomer = mode === "recurring-percentage" ? commissionPerSale * months : commissionPerSale;
  const totalCommission = commissionPerRecurringCustomer * salesCount;
  const merchantNetPerSale = saleAmount - commissionPerSale;
  const effectiveRate = (commissionPerSale / saleAmount) * 100;
  const rows = [10, 20, 30, 40].map((scenarioRate) => {
    const perSale = saleAmount * (scenarioRate / 100);
    const perCustomer = mode === "recurring-percentage" ? perSale * months : perSale;
    return { label: `${scenarioRate}% commission`, values: [money(perSale), money(perCustomer * salesCount), money(saleAmount - perSale)] };
  });

  return {
    errors: {},
    results: [
      { label: mode === "recurring-percentage" ? "Commission per recurring customer" : "Commission per sale", value: money(commissionPerRecurringCustomer), primary: true, help: mode === "recurring-percentage" ? "Monthly commission multiplied by the entered recurring months." : "Commission earned on one conversion." },
      { label: "Total commission payout", value: money(totalCommission), primary: true, help: "Commission multiplied by the entered sales or referrals." },
      { label: "Merchant net per sale", value: money(merchantNetPerSale), help: "Sale amount minus commission before payment, product and operating costs." },
      { label: "Effective commission rate", value: percent(effectiveRate) },
    ],
    note: "Check whether the program calculates commission on the pre-tax or post-tax amount, whether shipping is included, and whether refunds, chargebacks or coupon redemptions reverse commissions.",
    table: { caption: "Commission rate comparison", columns: ["Rate", "Per sale", "Total payout", "Merchant net per sale"], rows },
  };
}

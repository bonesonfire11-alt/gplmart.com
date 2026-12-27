import type { CalculationResult, ParsedInputValues } from "../types";
import { finiteNonNegative, finitePositive, invalid, money, num, optionalNum, percent, validRate } from "./helpers";

export function calculatePaymentProcessingFee(values: ParsedInputValues): CalculationResult {
  const mode = String(values.mode ?? "deduct");
  const amount = num(values, "amount");
  const pct = num(values, "feePct");
  const fixed = num(values, "fixedFee");
  const transactions = optionalNum(values, "monthlyTransactions");
  if (!finitePositive(amount)) return invalid({ amount: mode === "gross-up" ? "Desired net amount must be greater than zero." : "Payment amount must be greater than zero." });
  if (!validRate(pct)) return invalid({ feePct: "Percentage fee must be at least 0% and below 100%." });
  if (!finiteNonNegative(fixed)) return invalid({ fixedFee: "Fixed fee cannot be negative." });
  if (transactions !== undefined && (!Number.isFinite(transactions) || transactions <= 0)) return invalid({ monthlyTransactions: "Monthly transactions must be greater than zero or left blank." });

  const rate = pct / 100;
  const charged = mode === "gross-up" ? (amount + fixed) / (1 - rate) : amount;
  const fee = mode === "gross-up" ? charged - amount : charged * rate + fixed;
  const net = charged - fee;
  const effective = charged === 0 ? null : (fee / charged) * 100;
  const monthlyFees = transactions === undefined ? null : fee * transactions;
  const rows = [10, 50, 100, 500].map((scenarioAmount) => {
    const scenarioFee = scenarioAmount * rate + fixed;
    return { label: `Payment ${scenarioAmount}`, values: [money(scenarioAmount), money(scenarioFee), money(scenarioAmount - scenarioFee), percent((scenarioFee / scenarioAmount) * 100)] };
  });

  return {
    errors: {},
    results: mode === "gross-up"
      ? [
          { label: "Amount to charge", value: money(charged), primary: true, help: "Charge amount needed so the entered net amount remains after fees." },
          { label: "Processing fee", value: money(fee), primary: true },
          { label: "Net received", value: money(net), tone: "positive" },
          { label: "Effective fee rate", value: percent(effective), help: "Fee divided by the total customer charge." },
          ...(monthlyFees === null ? [] : [{ label: "Monthly fees at entered volume", value: money(monthlyFees) }]),
        ]
      : [
          { label: "Processing fee", value: money(fee), primary: true, help: "Percentage fee plus fixed fee for one payment." },
          { label: "Net received", value: money(net), primary: true, tone: net >= 0 ? "positive" : "negative" },
          { label: "Effective fee rate", value: percent(effective), help: "Fee divided by the customer payment amount." },
          { label: "Charge needed for same net", value: money((net + fixed) / (1 - rate)), help: "Gross-up amount if the customer payment should leave this net after fees." },
          ...(monthlyFees === null ? [] : [{ label: "Monthly fees at entered volume", value: money(monthlyFees) }]),
        ],
    note: "Use the exact percentage, fixed fee, international card adjustment, currency conversion and refund policy from your processor. Fixed fees make small payments proportionally more expensive.",
    table: { caption: "Fee impact by payment size", columns: ["Payment", "Charge", "Fee", "Net", "Effective rate"], rows },
  };
}

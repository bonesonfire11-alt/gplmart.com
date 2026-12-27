import type { CalculationResult, ParsedInputValues } from "../types";
import { finitePositive, invalid, money, num, optionalNum, validRate } from "./helpers";

function splitInclusive(amount: number, ratePct: number): { net: number; tax: number; gross: number } {
  const fraction = ratePct / 100;
  const net = amount / (1 + fraction);
  const tax = net * fraction;
  return { net, tax, gross: net + tax };
}

export function calculateGst(values: ParsedInputValues): CalculationResult {
  const mode = String(values.mode ?? "exclusive");
  const salesAmount = num(values, "salesAmount");
  const salesRate = num(values, "salesGstRatePct");
  const purchaseAmount = optionalNum(values, "purchaseAmount") ?? 0;
  const purchaseRate = optionalNum(values, "purchaseGstRatePct") ?? salesRate;
  if (!finitePositive(salesAmount)) return invalid({ salesAmount: "Sales amount must be greater than zero." });
  if (!validRate(salesRate)) return invalid({ salesGstRatePct: "Sales GST rate must be at least 0% and below 100%." });
  if (!Number.isFinite(purchaseAmount) || purchaseAmount < 0) return invalid({ purchaseAmount: "Purchase amount must be a valid non-negative amount or left blank." });
  if (!validRate(purchaseRate)) return invalid({ purchaseGstRatePct: "Purchase GST rate must be at least 0% and below 100%." });

  const sales = mode === "inclusive" ? splitInclusive(salesAmount, salesRate) : { net: salesAmount, tax: salesAmount * (salesRate / 100), gross: salesAmount * (1 + salesRate / 100) };
  const purchases = purchaseAmount === 0 ? { net: 0, tax: 0, gross: 0 } : mode === "inclusive" ? splitInclusive(purchaseAmount, purchaseRate) : { net: purchaseAmount, tax: purchaseAmount * (purchaseRate / 100), gross: purchaseAmount * (1 + purchaseRate / 100) };
  const netPayable = Math.max(0, sales.tax - purchases.tax);
  const creditCarriedForward = Math.max(0, purchases.tax - sales.tax);
  const rows = [5, 10, 12, 18].map((rate) => {
    const scenario = mode === "inclusive" ? splitInclusive(salesAmount, rate) : { net: salesAmount, tax: salesAmount * (rate / 100), gross: salesAmount * (1 + rate / 100) };
    return { label: `${rate}% sales GST`, values: [money(scenario.tax), money(Math.max(0, scenario.tax - purchases.tax))] };
  });

  return {
    errors: {},
    results: [
      { label: "Output GST on sales", value: money(sales.tax), primary: true, help: "GST included in or added to the entered sales amount." },
      { label: "Net GST payable", value: money(netPayable), primary: true, tone: netPayable >= 0 ? "positive" : "negative", help: "Output GST minus the entered input tax credit, floored at zero." },
      { label: "Input GST credit", value: money(purchases.tax), help: "GST included in or added to the entered business purchase amount." },
      { label: "Credit carried forward", value: money(creditCarriedForward), help: "Excess input credit when purchase GST exceeds sales GST in this simplified model." },
      { label: "Sales amount before GST", value: money(sales.net) },
      { label: "Sales amount including GST", value: money(sales.gross) },
    ],
    note: "GST systems differ by country and sometimes by state, product, registration status and place of supply. Input tax credit eligibility, blocked credits, reverse-charge rules and filing periods are not determined here. This is not filing advice.",
    table: { caption: "Net payable at different sales rates", columns: ["Sales rate", "Output GST", "Net payable"], rows },
  };
}

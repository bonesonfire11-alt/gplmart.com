import type { CalculationResult, ParsedInputValues, ResultTable } from "../types";
import { amortize, byYear, levelPayment, sum, type AmortizationRow } from "./amortization";
import { invalid, money, num, numberValue, percent, rowsValue, text } from "./helpers";

function yearlyTable(rows: AmortizationRow[]): ResultTable {
  return { caption: "Yearly amortization", columns: ["Year", "Paid", "Interest", "Principal", "Balance"], rows: byYear(rows).map((y) => ({ label: `Year ${y.year}`, values: [money(y.payment), money(y.interest), money(y.principal), money(y.balance)] })) };
}

function monthlyTable(rows: AmortizationRow[]): ResultTable {
  return { caption: "Monthly payment schedule", columns: ["Month", "Payment", "Interest", "Principal", "Balance"], rows: rows.map((r) => ({ label: `Month ${r.month}`, values: [money(r.payment), money(r.interest), money(r.principal), money(r.balance)] })) };
}

export function calculateLoanEmi(v: ParsedInputValues): CalculationResult {
  const amount = num(v, "amount");
  const months = Math.round(num(v, "term") * (v.termUnit === "months" ? 1 : 12));
  if (!(amount > 0)) return invalid({ amount: "Enter a loan amount above zero." });
  if (months < 1 || months > 600) return invalid({ term: "Enter a term between 1 and 600 months." });
  const rate = num(v, "ratePct") / 1200;
  const emi = levelPayment(amount, rate, months);
  const base = amortize(amount, rate, emi)!;
  const rows = amortize(amount, rate, emi, (month) => num(v, "extraMonthly") + (month === num(v, "lumpMonth") ? num(v, "lumpSum") : 0))!;
  const interest = sum(rows, (r) => r.interest);
  const fee = (amount * num(v, "feePct")) / 100;
  return {
    errors: {},
    results: [
      { label: "Monthly payment (EMI)", value: money(emi), primary: true },
      { label: "Total interest", value: money(interest), primary: true },
      { label: "Total of payments", value: money(amount + interest) },
      { label: "Processing fee", value: money(fee) },
      { label: "Total cost of borrowing", value: money(interest + fee) },
      { label: "Months to repay", value: numberValue(rows.length, 0) },
      { label: "Months saved by prepaying", value: numberValue(base.length - rows.length, 0) },
      { label: "Interest saved by prepaying", value: money(sum(base, (r) => r.interest) - interest), tone: "positive" },
    ],
    chart: { title: "Where the money goes", bars: [{ label: "Principal", value: amount, display: money(amount) }, { label: "Interest", value: interest, display: money(interest) }, { label: "Fee", value: fee, display: money(fee) }] },
    table: yearlyTable(rows),
    schedules: [monthlyTable(rows)],
    note: "Monthly reducing-balance estimate. Lenders may round each installment or accrue interest daily, so your statement can differ slightly.",
  };
}

export function calculateMortgage(v: ParsedInputValues): CalculationResult {
  const price = num(v, "homePrice");
  const down = (price * num(v, "downPct")) / 100;
  const loan = price - down;
  if (!(price > 0)) return invalid({ homePrice: "Enter a home price above zero." });
  if (!(loan > 0)) return invalid({ downPct: "The down payment must be less than the price." });
  const rate = num(v, "ratePct") / 1200;
  const months = Number(v.years) * 12;
  const payment = levelPayment(loan, rate, months);
  const extra = () => num(v, "extraMonthly");
  const rows = amortize(loan, rate, payment, extra)!;
  const scheduled = amortize(loan, rate, payment)!;
  const pmiLimit = (price * num(v, "pmiEndLtv")) / 100;
  const pmi = loan > price * 0.8 ? (loan * num(v, "pmiPct")) / 1200 : 0;
  // Automatic PMI termination follows the original schedule, not prepayments.
  const pmiMonths = pmi ? Math.min(rows.length, scheduled.findIndex((r) => r.balance <= pmiLimit) + 1 || scheduled.length) : 0;
  const tax = (price * num(v, "taxPct")) / 1200;
  const insurance = num(v, "insuranceYearly") / 12;
  const hoa = num(v, "hoaMonthly");
  const interest = sum(rows, (r) => r.interest);
  const compare = [15, 20, 30].map((years) => {
    const p = levelPayment(loan, rate, years * 12);
    return { label: `${years}-year term`, values: [money(p), money(p * years * 12 - loan), money(p * years * 12)] };
  });
  return {
    errors: {},
    results: [
      { label: "Estimated monthly payment", value: money(payment + tax + insurance + pmi + hoa), primary: true },
      { label: "Principal and interest", value: money(payment), primary: true },
      { label: "Loan amount", value: money(loan) },
      { label: "Property tax per month", value: money(tax) },
      { label: "Home insurance per month", value: money(insurance) },
      { label: "Mortgage insurance (PMI) per month", value: money(pmi) },
      { label: "Months paying PMI", value: numberValue(pmiMonths, 0) },
      { label: "Total interest", value: money(interest) },
      { label: "Payoff time in years", value: numberValue(rows.length / 12, 1) },
      { label: "Interest saved by extra payments", value: money(sum(scheduled, (r) => r.interest) - interest), tone: "positive" },
    ],
    chart: { title: "First monthly payment", bars: [["Principal and interest", payment], ["Property tax", tax], ["Insurance", insurance], ["PMI", pmi], ["HOA", hoa]].map(([label, amount]) => ({ label: String(label), value: Number(amount), display: money(Number(amount)) })) },
    table: { caption: "Term comparison at the same rate", columns: ["Term", "Principal and interest", "Total interest", "Total paid"], rows: compare },
    schedules: [yearlyTable(rows), monthlyTable(rows)],
  };
}

/** Annualized monthly rate that equates the payments to the cash actually received. */
export function effectiveApr(received: number, payment: number, months: number): number {
  let low = 0;
  let high = 1;
  for (let i = 0; i < 100; i++) {
    const mid = (low + high) / 2;
    if (levelPayment(received, mid, months) > payment) high = mid;
    else low = mid;
  }
  return low * 1200;
}

export function calculateLoanComparison(v: ParsedInputValues): CalculationResult {
  const loans = rowsValue(v, "loans").map((row, index) => {
    const amount = Number(row.amount);
    const months = Math.round(Number(row.months));
    const fee = Number(row.fee);
    const payment = levelPayment(amount, Number(row.ratePct) / 1200, months);
    const interest = payment * months - amount;
    return { name: String(row.name || `Loan ${String.fromCharCode(65 + index)}`), amount, months, fee, payment, interest, cost: interest + fee };
  });
  if (loans.some((loan) => !(loan.amount > loan.fee) || loan.months < 1)) return invalid({ loans: "Each loan needs a term and an amount larger than its fee." });
  const cheapest = loans.reduce((best, loan) => (loan.cost < best.cost ? loan : best));
  const dearest = loans.reduce((worst, loan) => (loan.cost > worst.cost ? loan : worst));
  const lowestPayment = loans.reduce((best, loan) => (loan.payment < best.payment ? loan : best));
  return {
    errors: {},
    results: [
      { label: "Lowest total cost", value: text(cheapest.name), primary: true },
      { label: "Savings versus costliest offer", value: money(dearest.cost - cheapest.cost), primary: true },
      { label: "Lowest monthly payment", value: text(lowestPayment.name) },
    ],
    chart: { title: "Interest plus fees", bars: loans.map((loan) => ({ label: loan.name, value: loan.cost, display: money(loan.cost) })) },
    table: { caption: "Offer comparison", columns: ["Offer", "Monthly payment", "Total interest", "Fees", "Interest + fees", "APR with fees"], rows: loans.map((loan) => ({ label: loan.name, values: [money(loan.payment), money(loan.interest), money(loan.fee), money(loan.cost), percent(effectiveApr(loan.amount - loan.fee, loan.payment, loan.months))] })) },
    note: "APR here treats the entered fee as deducted from the loan proceeds. A lender's disclosed APR can include other charges.",
  };
}

export function calculateCreditCardPayoff(v: ParsedInputValues): CalculationResult {
  const balance = num(v, "balance");
  const rate = num(v, "aprPct") / 1200;
  if (!(balance > 0)) return invalid({ balance: "Enter a balance above zero." });
  const minimum = (percentOfBalance: number, floor: number) => {
    const rows: AmortizationRow[] = [];
    let owed = balance;
    for (let month = 1; owed > 0.005 && month <= 1200; month++) {
      const interest = owed * rate;
      const paid = Math.min(owed + interest, Math.max(floor, (owed * percentOfBalance) / 100 + interest));
      owed += interest - paid;
      rows.push({ month, payment: paid, interest, principal: paid - interest, balance: owed });
    }
    return owed > 0.005 ? null : rows;
  };
  const payment = v.mode === "months" ? levelPayment(balance, rate, Math.round(num(v, "months"))) : num(v, "payment");
  const rows = v.mode === "minimum" ? minimum(num(v, "minPct"), num(v, "minFloor")) : amortize(balance, rate, payment);
  if (!rows) return invalid(v.mode === "minimum" ? { minPct: "This minimum-payment rule never clears the balance." } : { payment: `Pay more than the first month's interest (${(balance * rate).toFixed(2)}).` });
  const interest = sum(rows, (r) => r.interest);
  return {
    errors: {},
    results: [
      { label: v.mode === "minimum" ? "First month's payment" : "Monthly payment", value: money(v.mode === "minimum" ? rows[0]!.payment : payment), primary: true },
      { label: "Months to pay off", value: numberValue(rows.length, 0), primary: true },
      { label: "Total interest", value: money(interest), tone: "negative" },
      { label: "Total paid", value: money(balance + interest) },
    ],
    chart: { title: "Balance versus interest", bars: [{ label: "Current balance", value: balance, display: money(balance) }, { label: "Interest", value: interest, display: money(interest) }] },
    table: { caption: "Fixed-payment targets", columns: ["Plan", "Monthly payment", "Total interest"], rows: [12, 24, 36].map((months) => {
      const p = levelPayment(balance, rate, months);
      return { label: `Paid off in ${months} months`, values: [money(p), money(p * months - balance)] };
    }) },
    schedules: [monthlyTable(rows)],
    note: "Assumes no new charges, a constant APR and monthly interest of APR ÷ 12. Issuers usually calculate interest on an average daily balance.",
  };
}

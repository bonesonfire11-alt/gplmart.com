/** Level payment for a fully amortizing loan. `rate` is the periodic rate as a decimal. */
export function levelPayment(principal: number, rate: number, periods: number): number {
  return rate === 0 ? principal / periods : (principal * rate) / (1 - (1 + rate) ** -periods);
}

export interface AmortizationRow {
  month: number;
  payment: number;
  interest: number;
  principal: number;
  balance: number;
}

/** Month-by-month schedule. Returns null if the payment never retires the balance within 100 years. */
export function amortize(principal: number, rate: number, payment: number, extra: (month: number) => number = () => 0): AmortizationRow[] | null {
  const rows: AmortizationRow[] = [];
  let balance = principal;
  for (let month = 1; balance > 0.005; month++) {
    if (month > 1200) return null;
    const interest = balance * rate;
    const due = balance + interest;
    let paid = Math.min(due, payment + extra(month));
    if (due - paid < 0.005) paid = due;
    if (paid <= interest && extra(month + 1) === 0) return null;
    balance = due - paid;
    rows.push({ month, payment: paid, interest, principal: paid - interest, balance });
  }
  return rows;
}

export function sum<T>(items: T[], pick: (item: T) => number): number {
  return items.reduce((total, item) => total + pick(item), 0);
}

export function byYear(rows: AmortizationRow[]) {
  return Array.from({ length: Math.ceil(rows.length / 12) }, (_, index) => {
    const slice = rows.slice(index * 12, index * 12 + 12);
    return { year: index + 1, payment: sum(slice, (row) => row.payment), interest: sum(slice, (row) => row.interest), principal: sum(slice, (row) => row.principal), balance: slice.at(-1)!.balance };
  });
}

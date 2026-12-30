import type { CalculationResult, ParsedInputValues } from "../types";
import { invalid, money, num, numberValue, percent, text } from "./helpers";

/** Future value of a starting balance plus level monthly deposits at monthly rate `i`. */
export function futureValue(initial: number, deposit: number, i: number, months: number, atStart = false): number {
  const growth = (1 + i) ** months;
  const annuity = i === 0 ? months : ((growth - 1) / i) * (atStart ? 1 + i : 1);
  return initial * growth + deposit * annuity;
}

const monthlyEquivalent = (annualPct: number, periods: number) => (1 + annualPct / 100 / periods) ** (periods / 12) - 1;

export function calculateCompoundInterest(v: ParsedInputValues): CalculationResult {
  const initial = num(v, "principal");
  const deposit = num(v, "monthly");
  const rate = num(v, "ratePct");
  const periods = Number(v.compounding);
  const years = num(v, "years");
  const months = Math.round(years * 12);
  if (months < 1) return invalid({ years: "Enter at least one month." });
  const atStart = v.timing === "start";
  const i = monthlyEquivalent(rate, periods);
  const end = futureValue(initial, deposit, i, months, atStart);
  const invested = initial + deposit * months;
  const real = end / (1 + num(v, "inflationPct") / 100) ** (months / 12);
  const points = Array.from({ length: Math.ceil(months / 12) }, (_, index) => Math.min(months, (index + 1) * 12));
  return {
    errors: {},
    results: [
      { label: "Future balance", value: money(end), primary: true },
      { label: "Interest earned", value: money(end - invested), primary: true, tone: "positive" },
      { label: "Total deposited", value: money(invested) },
      { label: "Effective annual yield (APY)", value: percent(((1 + rate / 100 / periods) ** periods - 1) * 100, 3) },
      { label: "Balance in today's money", value: money(real) },
    ],
    chart: { title: "Deposits and interest", bars: [{ label: "Deposits", value: invested, display: money(invested) }, { label: "Interest", value: end - invested, display: money(end - invested) }] },
    table: {
      caption: "Rate scenarios",
      columns: ["Scenario", "Annual rate", "Future balance", "Interest"],
      rows: [-2, 0, 2].map((delta) => {
        const r = Math.max(0, rate + delta);
        const total = futureValue(initial, deposit, monthlyEquivalent(r, periods), months, atStart);
        return { label: delta === 0 ? "Your rate" : delta < 0 ? "Lower rate" : "Higher rate", values: [percent(r), money(total), money(total - invested)] };
      }),
    },
    schedules: [{ caption: "Year-by-year growth", columns: ["Year", "Deposited", "Interest", "Balance"], rows: points.map((m, index) => {
      const total = futureValue(initial, deposit, i, m, atStart);
      return { label: `Year ${index + 1}`, values: [money(initial + deposit * m), money(total - initial - deposit * m), money(total)] };
    }) }],
  };
}

export function calculateSavingsGoal(v: ParsedInputValues): CalculationResult {
  const goal = num(v, "goal");
  const current = num(v, "current");
  const i = monthlyEquivalent(num(v, "ratePct"), 12);
  const months = Math.round(num(v, "years") * 12);
  if (!(goal > 0)) return invalid({ goal: "Enter a goal above zero." });
  if (months < 1) return invalid({ years: "Enter at least one month." });
  const required = (m: number) => Math.max(0, (goal - current * (1 + i) ** m) / (i === 0 ? m : ((1 + i) ** m - 1) / i));
  const monthly = required(months);
  const end = futureValue(current, monthly, i, months);
  return {
    errors: {},
    results: [
      { label: "Save each month", value: money(monthly), primary: true },
      { label: "Equivalent weekly amount", value: money((monthly * 12) / 52), primary: true },
      { label: "Your new deposits", value: money(monthly * months) },
      { label: "Interest contribution", value: money(end - current - monthly * months) },
      { label: "Projected balance", value: money(end) },
    ],
    table: { caption: "Deadline trade-offs", columns: ["Deadline", "Monthly saving", "Total deposits"], rows: [-12, 0, 12, 24].filter((d) => months + d >= 1).map((d) => ({ label: `${months + d} months`, values: [money(required(months + d)), money(required(months + d) * (months + d))] })) },
    note: monthly === 0 ? "Your current savings already reach the goal under these assumptions." : "Deposits are assumed at the end of each month with monthly compounding.",
  };
}

export function calculateSimpleInterest(v: ParsedInputValues): CalculationResult {
  const solve = v.solveFor as string;
  const basis = v.timeUnit === "days" ? Number(v.dayBasis) : v.timeUnit === "months" ? 12 : 1;
  let principal = num(v, "principal");
  let rate = num(v, "ratePct") / 100;
  let years = num(v, "time") / basis;
  const known = num(v, "interest");
  if (solve === "principal") principal = known / (rate * years);
  if (solve === "rate") rate = known / (principal * years);
  if (solve === "time") years = known / (principal * rate);
  const interest = solve === "interest" ? principal * rate * years : known;
  if (![principal, rate, years, interest].every(Number.isFinite)) return invalid({ [solve === "principal" ? "ratePct" : "principal"]: "Principal, rate and time must be above zero to solve for this value." });
  return {
    errors: {},
    results: [
      { label: "Interest", value: money(interest), primary: true },
      { label: "Total amount", value: money(principal + interest), primary: true },
      { label: "Principal", value: money(principal) },
      { label: "Annual rate", value: percent(rate * 100, 4) },
      { label: "Time in years", value: numberValue(years, 4) },
      { label: "Interest per day (365-day year)", value: money((principal * rate) / 365, 4) },
    ],
  };
}

function sip(monthly: number, i: number, years: number, stepUp: number) {
  let balance = 0;
  let invested = 0;
  const rows = [];
  for (let year = 0; year < years; year++) {
    const deposit = monthly * (1 + stepUp) ** year;
    for (let m = 0; m < 12; m++) {
      balance = (balance + deposit) * (1 + i);
      invested += deposit;
    }
    rows.push({ year: year + 1, deposit, invested, balance });
  }
  return { balance, invested, rows };
}

export function calculateSip(v: ParsedInputValues): CalculationResult {
  const monthly = num(v, "monthly");
  const years = Math.round(num(v, "years"));
  const i = num(v, "returnPct") / 1200;
  if (!(monthly > 0)) return invalid({ monthly: "Enter a monthly investment above zero." });
  if (years < 1) return invalid({ years: "Enter at least one year." });
  const plan = sip(monthly, i, years, num(v, "stepUpPct") / 100);
  const flat = sip(monthly, i, years, 0);
  return {
    errors: {},
    results: [
      { label: "Estimated value", value: money(plan.balance), primary: true },
      { label: "Estimated gains", value: money(plan.balance - plan.invested), primary: true },
      { label: "Total invested", value: money(plan.invested) },
      { label: "Extra value from step-up", value: money(plan.balance - flat.balance), tone: "positive" },
    ],
    chart: { title: "With and without step-up", bars: [{ label: "With step-up", value: plan.balance, display: money(plan.balance) }, { label: "Flat contribution", value: flat.balance, display: money(flat.balance) }] },
    table: { caption: "Return scenarios", columns: ["Assumed return", "Invested", "Estimated value"], rows: [-4, 0, 4].map((d) => {
      const r = Math.max(0, num(v, "returnPct") + d);
      return { label: `${r}% a year`, values: [money(plan.invested), money(sip(monthly, r / 1200, years, num(v, "stepUpPct") / 100).balance)] };
    }) },
    schedules: [{ caption: "Year-by-year plan", columns: ["Year", "Monthly amount", "Invested", "Value"], rows: plan.rows.map((r) => ({ label: `Year ${r.year}`, values: [money(r.deposit), money(r.invested), money(r.balance)] })) }],
    note: "Returns are an assumption, not a forecast. Market-linked investments can lose value, and fees and taxes are not deducted.",
  };
}

export function calculateRoi(v: ParsedInputValues): CalculationResult {
  const cost = num(v, "invested") + num(v, "costs");
  const returned = num(v, "finalValue") + num(v, "income");
  if (!(cost > 0)) return invalid({ invested: "Total invested plus costs must be above zero." });
  const gain = returned - cost;
  const years = typeof v.years === "number" ? v.years : 0;
  const annual = years > 0 ? ((returned / cost) ** (1 / years) - 1) * 100 : null;
  return {
    errors: {},
    results: [
      { label: "Return on investment", value: percent((gain / cost) * 100), primary: true, tone: gain < 0 ? "negative" : "positive" },
      { label: "Annualized ROI", value: percent(annual), primary: true },
      { label: "Net gain or loss", value: money(gain), tone: gain < 0 ? "negative" : "positive" },
      { label: "Total cost basis", value: money(cost) },
      { label: "Money multiple", value: numberValue(returned / cost, 2) },
    ],
    chart: { title: "Cost and value", bars: [{ label: "Cost basis", value: cost, display: money(cost) }, { label: "Value returned", value: returned, display: money(returned) }] },
    note: years > 0 ? "Annualized ROI is the constant yearly rate that would turn the cost into the returned value." : "Add a holding period to see annualized ROI.",
  };
}

export function calculateInflation(v: ParsedInputValues): CalculationResult {
  const amount = num(v, "amount");
  const rate = num(v, "ratePct") / 100;
  const years = num(v, "years");
  if (rate <= -1) return invalid({ ratePct: "The rate must be above -100%." });
  const factor = (1 + rate) ** years;
  const today = v.mode === "today";
  return {
    errors: {},
    results: [
      { label: today ? "Value in today's money" : "Future cost", value: money(today ? amount / factor : amount * factor), primary: true },
      { label: "Cumulative price change", value: percent((factor - 1) * 100), primary: true },
      { label: "Purchasing power of unchanged cash", value: money(amount / factor) },
      { label: "Years for prices to double", value: rate > 0 ? numberValue(Math.log(2) / Math.log(1 + rate), 1) : text("Never at this rate") },
    ],
    table: { caption: "Rate scenarios", columns: ["Inflation rate", "Future cost", "Purchasing power"], rows: [-1, 0, 2].map((d) => {
      const r = rate + d / 100;
      return { label: `${Number((r * 100).toFixed(2))}% a year`, values: [money(amount * (1 + r) ** years), money(amount / (1 + r) ** years)] };
    }) },
    note: "Uses the constant rate you enter. It does not look up consumer price index data.",
  };
}

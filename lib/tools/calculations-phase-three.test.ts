import { describe, expect, it } from "vitest";
import { runCalculator } from "./calculations";
import { getCalculatorById } from "./registry";
import type { CalculationResult, CalculatorId } from "./types";

function run(id: CalculatorId, overrides: Record<string, string> = {}): CalculationResult {
  const tool = getCalculatorById(id);
  return runCalculator(tool, { ...tool.exampleValues, ...overrides });
}
const get = (result: CalculationResult, label: string) => result.results.find((item) => item.label === label)?.value.value;
const list = (items: Record<string, string>[]) => JSON.stringify(items);

describe("loans and savings", () => {
  it.each<[CalculatorId, string, number]>([
    ["compound-interest", "Future balance", 54713.58],
    ["loan-emi", "Monthly payment (EMI)", 405.53],
    ["mortgage", "Principal and interest", 2022.62],
    ["mortgage", "Estimated monthly payment", 2539.28],
    ["savings-goal", "Save each month", 464.77],
    ["simple-interest", "Interest", 1800],
    ["sip", "Estimated value", 2323390.76],
    ["roi", "Return on investment", 32.35],
    ["roi", "Annualized ROI", 9.79],
    ["inflation", "Future cost", 1343.92],
    ["credit-card-payoff", "Months to pay off", 26],
  ])("%s %s matches the published example", (id, label, expected) => {
    expect(get(run(id), label)).toBeCloseTo(expected, label === "Estimated value" ? 0 : 1);
  });

  it("handles zero rates without dividing by zero", () => {
    expect(get(run("loan-emi", { ratePct: "0" }), "Monthly payment (EMI)")).toBeCloseTo(20000 / 60, 8);
    expect(get(run("compound-interest", { ratePct: "0" }), "Future balance")).toBe(34000);
    expect(get(run("savings-goal", { ratePct: "0" }), "Save each month")).toBeCloseTo(500, 8);
  });

  it("amortizes to zero and reports prepayment savings", () => {
    const plain = run("loan-emi");
    const schedule = plain.schedules![0]!.rows;
    expect(schedule).toHaveLength(60);
    expect(schedule.at(-1)!.values[3]!.value).toBeCloseTo(0, 2);
    const early = run("loan-emi", { extraMonthly: "100", lumpSum: "1000" });
    expect(Number(get(early, "Months saved by prepaying"))).toBeGreaterThan(10);
    expect(Number(get(early, "Interest saved by prepaying"))).toBeGreaterThan(0);
  });

  it("removes PMI only when required", () => {
    expect(get(run("mortgage"), "Mortgage insurance (PMI) per month")).toBe(0);
    const low = run("mortgage", { downPct: "10" });
    expect(get(low, "Mortgage insurance (PMI) per month")).toBe(150);
    expect(Number(get(low, "Months paying PMI"))).toBeGreaterThan(60);
    expect(run("mortgage", { downPct: "100" }).errors.downPct).toBeTruthy();
  });

  it("ranks offers by cost including fees and validates each row", () => {
    const result = run("loan-comparison");
    expect(get(result, "Lowest total cost")).toBe("Offer A");
    expect(get(result, "Savings versus costliest offer")).toBeCloseTo(328.44, 2);
    expect(Number(result.table!.rows[1]!.values[4]!.value)).toBeGreaterThan(6);
    expect(run("loan-comparison", { loans: list([{ amount: "1", ratePct: "1", months: "12", fee: "0" }]) }).errors.loans).toMatch(/at least 2/);
    expect(run("loan-comparison", { loans: list([{ amount: "-1", ratePct: "1", months: "12", fee: "0" }, { amount: "100", ratePct: "1", months: "12", fee: "0" }]) }).errors["loans.0.amount"]).toBeTruthy();
  });

  it("covers every card repayment mode", () => {
    expect(run("credit-card-payoff", { payment: "90" }).errors.payment).toMatch(/interest/);
    expect(get(run("credit-card-payoff", { mode: "months" }), "Months to pay off")).toBe(24);
    expect(Number(get(run("credit-card-payoff", { mode: "minimum" }), "Months to pay off"))).toBeGreaterThan(100);
    expect(run("credit-card-payoff", { mode: "minimum", minPct: "0", minFloor: "0" }).errors.minPct).toBeTruthy();
  });

  it("solves simple interest for each unknown", () => {
    expect(get(run("simple-interest", { solveFor: "principal" }), "Principal")).toBeCloseTo(10000);
    expect(get(run("simple-interest", { solveFor: "rate" }), "Annual rate")).toBeCloseTo(6);
    expect(get(run("simple-interest", { solveFor: "time" }), "Time in years")).toBeCloseTo(3);
    expect(get(run("simple-interest", { time: "90", timeUnit: "days", dayBasis: "360", principal: "5000", ratePct: "8" }), "Interest")).toBeCloseTo(100);
    expect(run("simple-interest", { solveFor: "principal", ratePct: "0" }).errors).not.toEqual({});
  });
});

describe("dates and time", () => {
  it("counts age with month-end and leap-day rules", () => {
    expect(get(run("age", { asOf: "2026-12-31" }), "Age")).toBe("36 years, 6 months, 16 days");
    expect(get(run("age", { birthDate: "2000-02-29", asOf: "2027-02-28" }), "Age")).toBe("27 years, 0 months, 0 days");
    expect(get(run("age", { birthDate: "2000-02-29", asOf: "2027-02-28", leapRule: "mar1" }), "Age")).toMatch(/^26 years, 11 months/);
    expect(get(run("age", { birthDate: "2000-02-29", asOf: "2027-03-01", leapRule: "mar1" }), "Age")).toBe("27 years, 0 months, 0 days");
    expect(run("age", { birthDate: "2027-01-01", asOf: "2026-01-01" }).errors.asOf).toBeTruthy();
  });

  it("differences and adds dates", () => {
    expect(get(run("date-difference"), "Total days")).toBe(59);
    expect(get(run("date-difference", { includeEnd: "yes" }), "Total days")).toBe(60);
    expect(get(run("date-difference", { startDate: "2027-03-01", endDate: "2027-01-01" }), "Total days")).toBe(59);
    expect(get(run("date-difference", { mode: "add", startDate: "2027-01-31", addMonths: "1", addDays: "0" }), "Resulting date")).toBe("February 28, 2027");
    expect(run("date-difference", { startDate: "2027-02-30" }).errors.startDate).toBeTruthy();
  });

  it("counts business days with weekends and holidays", () => {
    expect(get(run("business-days"), "Business days")).toBe(19);
    expect(get(run("business-days", { holidays: list([{ date: "2027-01-02" }]) }), "Business days")).toBe(21);
    expect(get(run("business-days", { holidays: "[]", weekend: "none" }), "Business days")).toBe(31);
    expect(get(run("business-days", { mode: "add", businessDays: "1", holidays: "[]" }), "Resulting date")).toBe("January 4, 2027");
  });

  it("wraps overnight spans and totals durations", () => {
    expect(get(run("time-duration"), "Duration")).toBe("8h 00m");
    expect(get(run("time-duration", { startTime: "22:00", endTime: "06:00", breakMinutes: "0" }), "Total minutes")).toBe(480);
    expect(get(run("time-duration", { mode: "add" }), "Total time")).toBe("4h 15m");
    expect(run("time-duration", { breakMinutes: "900" }).errors.breakMinutes).toBeTruthy();
  });

  it("separates weekly and daily overtime", () => {
    expect(get(run("time-card"), "Estimated gross pay")).toBe(875);
    expect(get(run("time-card", { dailyOvertime: "8" }), "Overtime hours")).toBe(2.5);
    expect(get(run("time-card", { shifts: list([{ start: "08:58", end: "17:02", breakMinutes: "0" }]), rounding: "15" }), "Total decimal hours")).toBe(8);
  });
});

describe("everyday math", () => {
  it("splits tips to the cent and rounds", () => {
    expect(get(run("tip"), "Total with tip")).toBe(106.12);
    expect(get(run("tip"), "Each person pays")).toBe(35.38);
    expect(get(run("tip", { rounding: "person" }), "Total with tip")).toBe(108);
    expect(get(run("tip", { rounding: "total" }), "Total with tip")).toBe(107);
    expect(run("tip", { people: "0" }).errors.people).toBeTruthy();
  });

  it("handles ratios, unit prices, grades and GPA", () => {
    expect(get(run("ratio"), "Missing value D")).toBe(720);
    expect(get(run("ratio", { mode: "simplify", a: "1.5", b: "2.5" }), "Simplest form")).toBe("3 : 5");
    expect(get(run("ratio", { mode: "split", a: "3", b: "2" }), "Part A")).toBe(300);
    expect(run("ratio", { a: "0" }).errors.a).toBeTruthy();
    expect(get(run("unit-price"), "Best value")).toBe("Large bag");
    expect(get(run("unit-price"), "Best price per 100 g")).toBeCloseTo(0.66583, 4);
    expect(run("unit-price", { items: list([{ price: "1", quantity: "1", unit: "g", packs: "1" }, { price: "1", quantity: "1", unit: "l", packs: "1" }]) }).errors.items).toBeTruthy();
    expect(get(run("grade"), "Needed on remaining work")).toBeCloseTo(68.5, 6);
    expect(get(run("gpa"), "Term GPA (weighted)")).toBeCloseTo(51.5 / 13, 8);
    expect(get(run("gpa", { priorGpa: "3", priorCredits: "13" }), "Cumulative GPA (unweighted)")).toBeCloseTo((46 + 39) / 26, 8);
  });
});

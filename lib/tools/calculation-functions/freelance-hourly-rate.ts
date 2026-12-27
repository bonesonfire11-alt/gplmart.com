import type { CalculationResult, ParsedInputValues } from "../types";
import { finiteNonNegative, finitePositive, invalid, money, num, numberValue, validRate } from "./helpers";

export function calculateFreelanceHourlyRate(values: ParsedInputValues): CalculationResult {
  const desiredIncome = num(values, "desiredAnnualIncome");
  const expenses = num(values, "annualBusinessExpenses");
  const taxPct = num(values, "taxReservePct");
  const hoursPerWeek = num(values, "billableHoursPerWeek");
  const weeks = num(values, "workingWeeksPerYear");
  const bufferPct = num(values, "profitBufferPct");
  if (!finitePositive(desiredIncome)) return invalid({ desiredAnnualIncome: "Desired annual income must be greater than zero." });
  if (!finiteNonNegative(expenses)) return invalid({ annualBusinessExpenses: "Annual business expenses cannot be negative." });
  if (!validRate(taxPct)) return invalid({ taxReservePct: "Tax reserve must be at least 0% and below 100%." });
  if (!finitePositive(hoursPerWeek)) return invalid({ billableHoursPerWeek: "Billable hours per week must be greater than zero." });
  if (!finitePositive(weeks) || weeks > 52) return invalid({ workingWeeksPerYear: "Working weeks must be greater than zero and no more than 52." });
  if (!validRate(bufferPct)) return invalid({ profitBufferPct: "Profit buffer must be at least 0% and below 100%." });

  const billableHours = hoursPerWeek * weeks;
  const incomeBeforeTax = desiredIncome / (1 - taxPct / 100);
  const baseRevenue = incomeBeforeTax + expenses;
  const requiredRevenue = baseRevenue * (1 + bufferPct / 100);
  const hourlyRate = requiredRevenue / billableHours;
  const dayRate = hourlyRate * 8;
  const naiveHours = 40 * 52;
  const naiveRate = desiredIncome / naiveHours;
  const rows = [20, 25, 30, 35].map((hours) => {
    const scenarioHours = hours * weeks;
    return { label: `${hours} billable hours/week`, values: [numberValue(scenarioHours, 0), money(requiredRevenue / scenarioHours), money((requiredRevenue / scenarioHours) * 8)] };
  });

  return {
    errors: {},
    results: [
      { label: "Required hourly rate", value: money(hourlyRate), primary: true, help: "Required annual revenue divided by realistic billable hours." },
      { label: "Equivalent 8-hour day rate", value: money(dayRate), primary: true },
      { label: "Required annual revenue", value: money(requiredRevenue), help: "Income target adjusted for tax reserve, expenses and profit buffer." },
      { label: "Billable hours per year", value: numberValue(billableHours, 0) },
      { label: "Naive salary conversion rate", value: money(naiveRate), help: "Desired income divided by 2,080 hours, shown only to expose why it ignores unpaid time and costs." },
    ],
    note: "This planning formula treats the income target as the amount you want left after the entered tax reserve. It is not tax advice and does not model benefits, retirement contributions, insurance, late payments or local self-employment rules.",
    table: { caption: "Rate sensitivity to billable capacity", columns: ["Capacity", "Annual billable hours", "Hourly rate", "Day rate"], rows },
  };
}

import type { CalculationResult, ParsedInputValues } from "../types";
import { finitePositive, invalid, money, num, numberValue } from "./helpers";

export function calculateHourlyToAnnualSalary(values: ParsedInputValues): CalculationResult {
  const hourly = num(values, "hourlyRate");
  const hours = num(values, "hoursPerWeek");
  const weeks = num(values, "weeksPerYear");
  if (!finitePositive(hourly)) return invalid({ hourlyRate: "Hourly rate must be greater than zero." });
  if (!finitePositive(hours)) return invalid({ hoursPerWeek: "Hours per week must be greater than zero." });
  if (!finitePositive(weeks) || weeks > 52) return invalid({ weeksPerYear: "Weeks per year must be greater than zero and no more than 52." });

  const annual = hourly * hours * weeks;
  const weekly = hourly * hours;
  const monthly = annual / 12;
  const biweekly = annual / 26;
  const daily = hourly * 8;
  const annualHours = hours * weeks;
  const rows = [30, 35, 40, 45].map((scenarioHours) => ({ label: `${scenarioHours} hours/week`, values: [money(hourly * scenarioHours * weeks), money((hourly * scenarioHours * weeks) / 12)] }));

  return {
    errors: {},
    results: [
      { label: "Annual gross pay", value: money(annual), primary: true, help: "Hourly rate multiplied by hours per week and weeks per year." },
      { label: "Monthly gross pay", value: money(monthly), primary: true, help: "Annual gross pay divided by 12." },
      { label: "Weekly gross pay", value: money(weekly) },
      { label: "Biweekly gross pay", value: money(biweekly) },
      { label: "8-hour day gross pay", value: money(daily) },
      { label: "Paid hours per year", value: numberValue(annualHours, 0) },
    ],
    note: "This is gross pay before tax, benefits, deductions, overtime rules and unpaid time. If you only get paid for worked weeks, reduce the weeks-per-year input instead of using 52 by habit.",
    table: { caption: "Annual pay by weekly schedule", columns: ["Schedule", "Annual gross", "Monthly gross"], rows },
  };
}

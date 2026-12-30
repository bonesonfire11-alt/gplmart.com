import type { CalculationResult, ParsedInputValues } from "../types";
import { invalid, money, num, numberValue, rowsValue, text } from "./helpers";

const DAY = 86_400_000;
const utc = (iso: string) => new Date(`${iso}T00:00:00Z`);
const iso = (date: Date) => date.toISOString().slice(0, 10);
const daysBetween = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / DAY);
const weekday = (date: Date) => date.toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" });
const longDate = (date: Date) => date.toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });

/** Adds calendar months, clamping to the last day of shorter months. */
export function addMonths(date: Date, months: number): Date {
  const target = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + months, 1));
  const last = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
  target.setUTCDate(Math.min(date.getUTCDate(), last));
  return target;
}

export function calendarDifference(start: Date, end: Date): { years: number; months: number; days: number } {
  let months = (end.getUTCFullYear() - start.getUTCFullYear()) * 12 + end.getUTCMonth() - start.getUTCMonth();
  if (addMonths(start, months) > end) months--;
  return { years: Math.floor(months / 12), months: months % 12, days: daysBetween(addMonths(start, months), end) };
}

const ymd = (d: { years: number; months: number; days: number }) => `${d.years} years, ${d.months} months, ${d.days} days`;

export function calculateAge(v: ParsedInputValues): CalculationResult {
  const birth = utc(String(v.birthDate));
  const asOf = utc(String(v.asOf));
  if (asOf < birth) return invalid({ asOf: "Choose a date on or after the date of birth." });
  const leapBaby = birth.getUTCMonth() === 1 && birth.getUTCDate() === 29;
  const birthdayIn = (year: number) => (leapBaby && v.leapRule === "mar1" && new Date(Date.UTC(year, 1, 29)).getUTCMonth() !== 1 ? new Date(Date.UTC(year, 2, 1)) : addMonths(birth, (year - birth.getUTCFullYear()) * 12));
  let next = birthdayIn(asOf.getUTCFullYear());
  if (next < asOf) next = birthdayIn(asOf.getUTCFullYear() + 1);
  let age = calendarDifference(birth, asOf);
  if (leapBaby && v.leapRule === "mar1") {
    let years = asOf.getUTCFullYear() - birth.getUTCFullYear();
    if (birthdayIn(birth.getUTCFullYear() + years) > asOf) years--;
    age = { ...calendarDifference(birthdayIn(birth.getUTCFullYear() + years), asOf), years };
  }
  const total = daysBetween(birth, asOf);
  return {
    errors: {},
    results: [
      { label: "Age", value: text(ymd(age)), primary: true },
      { label: "Days until next birthday", value: numberValue(daysBetween(asOf, next), 0), primary: true },
      { label: "Next birthday", value: text(`${weekday(next)}, ${longDate(next)}`) },
      { label: "Total months completed", value: numberValue(age.years * 12 + age.months, 0) },
      { label: "Total weeks completed", value: numberValue(Math.floor(total / 7), 0) },
      { label: "Total days", value: numberValue(total, 0) },
      { label: "Born on a", value: text(weekday(birth)) },
    ],
  };
}

export function calculateDateDifference(v: ParsedInputValues): CalculationResult {
  const start = utc(String(v.startDate));
  if (v.mode === "add") {
    const result = new Date(addMonths(start, num(v, "addMonths")).getTime() + num(v, "addDays") * DAY);
    if (Number.isNaN(result.getTime()) || result.getUTCFullYear() < 1 || result.getUTCFullYear() > 9999) return invalid({ addDays: "The result is outside the supported calendar." });
    return { errors: {}, results: [{ label: "Resulting date", value: text(longDate(result)), primary: true }, { label: "Weekday", value: text(weekday(result)), primary: true }, { label: "Calendar days from start", value: numberValue(daysBetween(start, result), 0) }] };
  }
  const end = utc(String(v.endDate));
  const [from, to] = start <= end ? [start, end] : [end, start];
  const inclusive = v.includeEnd === "yes" ? new Date(to.getTime() + DAY) : to;
  const days = daysBetween(from, inclusive);
  return {
    errors: {},
    results: [
      { label: "Total days", value: numberValue(days, 0), primary: true },
      { label: "Calendar breakdown", value: text(ymd(calendarDifference(from, inclusive))), primary: true },
      { label: "Weeks and days", value: text(`${Math.floor(days / 7)} weeks, ${days % 7} days`) },
      { label: "Weekdays (Monday to Friday)", value: numberValue(countBusinessDays(from, days, [0, 6], new Set()), 0) },
      { label: "Hours", value: numberValue(days * 24, 0) },
    ],
    note: start > end ? "The start date is later than the end date, so the span is shown without a negative sign." : undefined,
  };
}

const weekends: Record<string, number[]> = { "sat-sun": [0, 6], "fri-sat": [5, 6], sun: [0], none: [] };

/** Business days in the `days` calendar days beginning at `from`. */
function countBusinessDays(from: Date, days: number, weekend: number[], holidays: Set<string>): number {
  let count = 0;
  for (let i = 0; i < days; i++) {
    const date = new Date(from.getTime() + i * DAY);
    if (!weekend.includes(date.getUTCDay()) && !holidays.has(iso(date))) count++;
  }
  return count;
}

export function calculateBusinessDays(v: ParsedInputValues): CalculationResult {
  const start = utc(String(v.startDate));
  const weekend = weekends[String(v.weekend)] ?? weekends["sat-sun"]!;
  const holidays = new Set(rowsValue(v, "holidays").map((row) => String(row.date ?? "")).filter(Boolean));
  if (v.mode === "add") {
    const target = Math.round(num(v, "businessDays"));
    let date = start;
    for (let found = 0; found < target; ) {
      date = new Date(date.getTime() + DAY);
      if (!weekend.includes(date.getUTCDay()) && !holidays.has(iso(date))) found++;
    }
    return { errors: {}, results: [{ label: "Resulting date", value: text(longDate(date)), primary: true }, { label: "Weekday", value: text(weekday(date)), primary: true }, { label: "Calendar days elapsed", value: numberValue(daysBetween(start, date), 0) }], note: "Counting starts on the day after the start date." };
  }
  const end = utc(String(v.endDate));
  if (end < start) return invalid({ endDate: "The end date must not be before the start date." });
  const days = daysBetween(start, end) + (v.includeEnd === "yes" ? 1 : 0);
  if (days > 36_600) return invalid({ endDate: "Use a range of 100 years or less." });
  const working = countBusinessDays(start, days, weekend, holidays);
  const beforeHolidays = countBusinessDays(start, days, weekend, new Set());
  return {
    errors: {},
    results: [
      { label: "Business days", value: numberValue(working, 0), primary: true },
      { label: "Calendar days counted", value: numberValue(days, 0), primary: true },
      { label: "Weekend days", value: numberValue(days - beforeHolidays, 0) },
      { label: "Holidays removed", value: numberValue(beforeHolidays - working, 0), help: "Holidays on weekends or outside the range are not subtracted twice." },
    ],
    note: v.includeEnd === "yes" ? "Both the start and end dates are counted." : "The start date is counted and the end date is not.",
  };
}

const minutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));
const clock = (total: number) => {
  const whole = Math.round(Math.abs(total));
  return `${total < 0 && whole ? "-" : ""}${Math.floor(whole / 60)}h ${String(whole % 60).padStart(2, "0")}m`;
};
const span = (start: number, end: number) => (end - start + 1440) % 1440;

export function calculateTimeDuration(v: ParsedInputValues): CalculationResult {
  if (v.mode === "add") {
    const rows = rowsValue(v, "durations");
    const total = rows.reduce((sum, row) => sum + (row.sign === "subtract" ? -1 : 1) * (Number(row.hours) * 60 + Number(row.minutes)), 0);
    return { errors: {}, results: [{ label: "Total time", value: text(clock(total)), primary: true }, { label: "Decimal hours", value: numberValue(total / 60, 2), primary: true }, { label: "Total minutes", value: numberValue(total, 0) }, { label: "Days (24-hour)", value: numberValue(total / 1440, 3) }] };
  }
  const gross = span(minutes(String(v.startTime)), minutes(String(v.endTime))) + num(v, "extraDays") * 1440;
  const net = gross - num(v, "breakMinutes");
  if (net < 0) return invalid({ breakMinutes: "The break is longer than the time span." });
  return {
    errors: {},
    results: [
      { label: "Duration", value: text(clock(net)), primary: true },
      { label: "Decimal hours", value: numberValue(net / 60, 2), primary: true },
      { label: "Total minutes", value: numberValue(net, 0) },
      { label: "Total seconds", value: numberValue(net * 60, 0) },
    ],
    note: "An end time earlier than the start time is treated as the next day. Clock changes for daylight saving are not applied.",
  };
}

export function calculateTimeCard(v: ParsedInputValues): CalculationResult {
  const step = Number(v.rounding);
  const round = (value: number) => (step ? (Math.round(value / step) * step) % 1440 : value);
  const dailyLimit = typeof v.dailyOvertime === "number" && v.dailyOvertime > 0 ? v.dailyOvertime * 60 : Infinity;
  const weeklyLimit = num(v, "weeklyOvertime") * 60;
  const shifts = rowsValue(v, "shifts").map((row, index) => ({ label: String(row.day || `Shift ${index + 1}`), worked: span(round(minutes(String(row.start))), round(minutes(String(row.end)))) - Number(row.breakMinutes) }));
  if (shifts.some((s) => s.worked < 0)) return invalid({ shifts: "A break is longer than its shift." });
  const total = shifts.reduce((sum, s) => sum + s.worked, 0);
  const dailyOver = shifts.reduce((sum, s) => sum + Math.max(0, s.worked - dailyLimit), 0);
  const overtime = dailyOver + Math.max(0, total - dailyOver - weeklyLimit);
  const regular = total - overtime;
  const rate = num(v, "hourlyRate");
  const regularPay = (regular / 60) * rate;
  const overtimePay = (overtime / 60) * rate * num(v, "multiplier");
  return {
    errors: {},
    results: [
      { label: "Total hours", value: text(clock(total)), primary: true },
      { label: "Estimated gross pay", value: money(regularPay + overtimePay), primary: true },
      { label: "Total decimal hours", value: numberValue(total / 60, 2) },
      { label: "Regular hours", value: numberValue(regular / 60, 2) },
      { label: "Overtime hours", value: numberValue(overtime / 60, 2) },
      { label: "Regular pay", value: money(regularPay) },
      { label: "Overtime pay", value: money(overtimePay) },
    ],
    table: { caption: "Shift detail", columns: ["Shift", "Hours", "Decimal"], rows: shifts.map((s) => ({ label: s.label, values: [text(clock(s.worked)), numberValue(s.worked / 60, 2)] })) },
    note: "Gross estimate for one workweek before tax. Overtime law differs by location and contract; check the rules that apply to you.",
  };
}

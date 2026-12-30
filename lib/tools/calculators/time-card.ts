import { defineTool, link, rows, select, textField, time } from "./define";
import { countInput, currencyInput, moneyInput } from "./shared";

const shift = (day: string) => ({ day, start: "09:00", end: "18:00", breakMinutes: "30" });

export const timeCardCalculator = defineTool({
  id: "time-card",
  category: "business",
  title: "Time Card Calculator",
  shortTitle: "Time card",
  description: "Total a week of shifts with unpaid breaks and overnight work, split daily or weekly overtime, apply punch rounding and estimate gross pay.",
  keywords: ["time card calculator", "timesheet calculator with lunch breaks", "work hours calculator", "weekly overtime calculator"],
  icon: "receipt",
  inputs: [
    currencyInput(),
    rows("shifts", "Shifts in one workweek", "Shift", [
      textField("day", "Day"),
      time("start", "Clock in", "09:00"),
      time("end", "Clock out", "17:00"),
      countInput("breakMinutes", "Unpaid break (minutes)", "30"),
    ], ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map(shift), { maxRows: 14 }),
    moneyInput("hourlyRate", "Hourly rate", "20"),
    moneyInput("weeklyOvertime", "Weekly overtime after (hours)", "40", undefined, { max: 168 }),
    moneyInput("dailyOvertime", "Daily overtime after (hours)", "", "Leave blank if daily overtime does not apply.", { required: false, max: 24 }),
    moneyInput("multiplier", "Overtime multiplier", "1.5", undefined, { min: 1, max: 5 }),
    select("rounding", "Punch rounding", [["0", "None"], ["5", "Nearest 5 minutes"], ["6", "Nearest 6 minutes"], ["15", "Nearest 15 minutes"]]),
  ],
  formula: "Gross pay = regular hours × rate + overtime hours × rate × multiplier",
  explain: "Daily overtime is separated first. Remaining hours above the weekly threshold are then counted, so no hour is paid as overtime twice.",
  example: { title: "Five 9:00 to 18:00 shifts with 30 minute breaks at 20 an hour", steps: ["Each shift is 8.5 paid hours, 42.5 for the week.", "Regular pay is 40 × 20 = 800.", "Overtime is 2.5 × 30 = 75."], result: "Estimated gross pay is 875." },
  howTo: ["Enter one workweek; add or remove shifts as needed.", "Deduct only unpaid breaks.", "Set the overtime rules that apply to your job."],
  sections: [
    ["Weekly and daily overtime", "The US federal Fair Labor Standards Act sets overtime after 40 hours in a workweek for covered non-exempt employees. Some states and many contracts add daily rules. Seventh-day and double-time rules are not modeled."],
    ["Punch rounding", "Rounding each clock time can favor either side on a given day. Employers must apply it lawfully; compare with unrounded hours if a paycheck looks low."],
  ],
  faq: [["How do overnight shifts work?", "A clock-out earlier than the clock-in is counted as the next day."], ["Is this a payroll record?", "No. It is an estimate before taxes and deductions; keep your employer's official records."]],
  related: ["time-duration", "hourly-to-annual-salary", "business-days", "freelance-hourly-rate"],
  articles: [link("/blog/best-productivity-apps-iphone-android-ranked", "Best productivity apps for iPhone and Android")],
  references: [link("https://www.dol.gov/agencies/whd/overtime", "US Department of Labor: overtime pay")],
  disclaimer: "Not legal or payroll advice. Overtime law varies by location and employment status.",
});

import { defineTool, link, rows, select, time } from "./define";
import { countInput, moneyInput } from "./shared";

const between = { inputId: "mode", equals: "between" };

export const timeDurationCalculator = defineTool({
  id: "time-duration",
  category: "date-time",
  title: "Time Duration Calculator",
  shortTitle: "Time duration",
  description: "Find the hours and minutes between two clock times, including overnight spans and breaks, or add and subtract a list of durations.",
  keywords: ["time duration calculator", "hours between two times", "add hours and minutes", "elapsed time calculator"],
  icon: "calendar",
  inputs: [
    select("mode", "Calculation", [["between", "Between two clock times"], ["add", "Add or subtract durations"]]),
    { ...time("startTime", "Start time", "09:15"), visibleWhen: between },
    { ...time("endTime", "End time", "17:45"), visibleWhen: between },
    countInput("extraDays", "Extra full days", "0", "For spans longer than 24 hours.", { max: 3660, visibleWhen: between }),
    countInput("breakMinutes", "Break to subtract (minutes)", "30", undefined, { visibleWhen: between }),
    rows("durations", "Durations", "Duration", [
      select("sign", "Operation", [["add", "Add"], ["subtract", "Subtract"]]),
      countInput("hours", "Hours", "1"),
      moneyInput("minutes", "Minutes", "30", undefined, { step: 1 }),
    ], [{ sign: "add", hours: "2", minutes: "45" }, { sign: "add", hours: "1", minutes: "30" }], { visibleWhen: { inputId: "mode", equals: "add" } }),
  ],
  formula: "Duration = (end − start, wrapped over midnight) + full days − break",
  explain: "Both times become minutes after midnight. A negative difference means the span crossed midnight, so 24 hours are added.",
  example: { title: "9:15 to 17:45 with a 30 minute break", steps: ["The span is 8 hours 30 minutes.", "Subtract the 30 minute break."], result: "The duration is 8h 00m, or 8.00 decimal hours." },
  howTo: ["Enter start and end times in your device's clock format.", "Add full days for long events and subtract unpaid breaks.", "Switch to add mode to total recordings, sessions or legs of a trip."],
  sections: [
    ["Decimal hours versus minutes", "8:45 is 8.75 hours, not 8.45. Billing and payroll systems usually want decimal hours, so both formats are shown."],
    ["Daylight saving and time zones", "The calculator works with clock readings only. If clocks moved during your span, or the two times are in different time zones, adjust by the difference."],
  ],
  faq: [["How is an overnight shift handled?", "22:00 to 06:00 is treated as eight hours into the next day."], ["Can I total a week of shifts with pay?", "Use the time card calculator, which adds overtime and gross pay."]],
  related: ["time-card", "date-difference", "business-days", "age"],
  articles: [link("/blog/best-productivity-apps-iphone-android-ranked", "Best productivity apps for iPhone and Android")],
  references: [link("https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst", "NIST: daylight saving time")],
});

import { date, defineTool, link, select } from "./define";
import { countInput } from "./shared";

const add = { inputId: "mode", equals: "add" };
const between = { inputId: "mode", equals: "between" };

export const dateDifferenceCalculator = defineTool({
  id: "date-difference",
  category: "date-time",
  title: "Date Difference Calculator",
  shortTitle: "Date difference",
  description: "Count the days, weeks and calendar months between two dates, with or without the end date, or add months and days to a date.",
  keywords: ["date difference calculator", "days between dates", "add days to a date", "weeks between two dates"],
  icon: "calendar",
  inputs: [
    select("mode", "Calculation", [["between", "Difference between two dates"], ["add", "Add or subtract from a date"]]),
    date("startDate", "Start date", "2027-01-01"),
    date("endDate", "End date", "2027-03-01", { visibleWhen: between }),
    select("includeEnd", "Count the end date?", [["no", "No, measure the difference"], ["yes", "Yes, count both ends"]], undefined, { visibleWhen: between }),
    countInput("addMonths", "Months to add", "0", "Use a negative number to subtract.", { min: -12000, max: 12000, visibleWhen: add }),
    countInput("addDays", "Days to add", "90", "Use a negative number to subtract.", { min: -1000000, max: 1000000, visibleWhen: add }),
  ],
  formula: "Days = end date − start date (+1 when both ends are counted)",
  explain: "Dates are compared as whole calendar days, so time zones and daylight saving changes cannot shift the result. Months are added before days.",
  example: { title: "January 1 to March 1, 2027", steps: ["January contributes 31 days.", "February 2027 contributes 28 days."], result: "The difference is 59 days, or 60 when both ends are counted." },
  howTo: ["Pick difference or add/subtract.", "Decide whether your count includes the final day, as for leave or hotel days.", "Use the business days calculator when weekends and holidays must be excluded."],
  sections: [
    ["The off-by-one question", "Monday to Friday is a difference of four days but a span of five. Travel and leave usually count both ends; countdowns and ages usually do not. The setting makes the choice visible."],
    ["Adding months", "Adding one month to January 31 lands on the last day of February. Because months vary in length, adding and then subtracting a month does not always return the original date."],
  ],
  faq: [["Does it handle leap years?", "Yes, using the Gregorian calendar rules."], ["Can the end date come first?", "Yes. The span is shown as a positive number with a note."]],
  related: ["business-days", "age", "time-duration"],
  articles: [link("/blog/best-productivity-apps-iphone-android-ranked", "Best productivity apps for iPhone and Android")],
  references: [link("https://www.timeanddate.com/date/leapyear.html", "Timeanddate: leap year rules")],
});

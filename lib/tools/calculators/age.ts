import { date, defineTool, link, select } from "./define";

export const ageCalculator = defineTool({
  id: "age",
  category: "date-time",
  title: "Age Calculator",
  shortTitle: "Age",
  description: "Get an exact age in years, months and days on any date, days until the next birthday and a clear choice for February 29 birthdays.",
  keywords: ["age calculator", "exact age in years months and days", "how old am i", "days until next birthday", "chronological age calculator"],
  icon: "calendar",
  popular: true,
  inputs: [
    date("birthDate", "Date of birth", "1990-06-15", { min: "1800-01-01" }),
    date("asOf", "Age on date", "2026-12-31", { defaultToday: true }),
    select("leapRule", "February 29 birthdays in common years", [["feb28", "Count on February 28"], ["mar1", "Count on March 1"]]),
  ],
  formula: "Age = completed calendar months since birth, expressed as years and months, plus remaining days",
  explain: "Whole months are counted on the calendar rather than by dividing days by 30 or 365, then the leftover days are counted exactly.",
  example: { title: "Born June 15, 1990, measured on December 31, 2026", steps: ["36 full years end on June 15, 2026.", "Six more full months end on December 15.", "16 days remain."], result: "The age is 36 years, 6 months and 16 days." },
  exampleValues: { asOf: "2026-12-31" },
  howTo: ["Enter the date of birth.", "Keep today's date or pick a cut-off date for an application or event.", "For a leap-day birthday, choose the rule that applies to you."],
  sections: [
    ["Why totals in months and years can differ from days", "Months have 28 to 31 days, so two people the same number of days old can differ by a day in calendar terms. Official age checks normally use the calendar method shown here."],
    ["Leap-day birthdays", "Jurisdictions and organizations disagree about whether someone born on February 29 reaches a new age on February 28 or March 1 in a common year. The choice is left to you instead of being hidden."],
  ],
  faq: [["Is my date of birth stored?", "No. The calculation runs in this browser tab and the date is not sent anywhere."], ["How is age at month end handled?", "A monthly anniversary that does not exist, such as April 31, is counted on the last day of that month."]],
  related: ["date-difference", "business-days", "time-duration"],
  articles: [link("/blog/best-productivity-apps-iphone-android-ranked", "Best productivity apps for iPhone and Android")],
  references: [link("https://www.timeanddate.com/date/leapyear.html", "Timeanddate: leap year rules")],
  disclaimer: "Not proof of age. Legal age rules vary by jurisdiction.",
});

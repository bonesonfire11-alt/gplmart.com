import { date, defineTool, link, rows, select } from "./define";
import { countInput } from "./shared";

export const businessDaysCalculator = defineTool({
  id: "business-days",
  category: "date-time",
  title: "Business Days Calculator",
  shortTitle: "Business days",
  description: "Count working days between dates or find a date a number of business days ahead, with your own weekend pattern and holiday list.",
  keywords: ["business days calculator", "working days between dates", "add business days to date", "workday calculator with holidays"],
  icon: "calendar",
  inputs: [
    select("mode", "Calculation", [["count", "Count business days"], ["add", "Add business days to a date"]]),
    date("startDate", "Start date", "2027-01-01"),
    date("endDate", "End date", "2027-01-31", { visibleWhen: { inputId: "mode", equals: "count" } }),
    select("includeEnd", "Count the end date?", [["yes", "Yes"], ["no", "No"]], undefined, { visibleWhen: { inputId: "mode", equals: "count" } }),
    countInput("businessDays", "Business days to add", "10", undefined, { max: 10000, visibleWhen: { inputId: "mode", equals: "add" } }),
    select("weekend", "Weekend", [["sat-sun", "Saturday and Sunday"], ["fri-sat", "Friday and Saturday"], ["sun", "Sunday only"], ["none", "No weekend"]]),
    rows("holidays", "Holidays to exclude", "Holiday", [date("date", "Holiday date", "", { required: false })], [{ date: "2027-01-01" }, { date: "2027-01-18" }], { minRows: 0, maxRows: 40 }),
  ],
  formula: "Business days = calendar days − weekend days − holidays that fall on working days",
  explain: "Every date in the range is checked against the chosen weekend and your holiday list, so a holiday on a weekend is never subtracted twice.",
  example: { title: "January 2027 with two US federal holidays", steps: ["January 2027 has 21 Monday-to-Friday dates.", "New Year's Day and Martin Luther King Jr. Day fall on weekdays."], result: "There are 19 business days." },
  howTo: ["Choose counting or adding.", "Set the weekend used where the work happens.", "Edit the holiday dates for your country, state or company."],
  sections: [
    ["Why holidays are entered by you", "Public holidays differ by country, region, employer and bank, and some are announced or moved late. An editable list avoids silently applying the wrong calendar. The two prefilled dates are examples for 2027."],
    ["Contract deadlines", "Agreements define whether the first day counts, what happens when a deadline lands on a holiday and which holidays apply. Match the settings to that wording."],
  ],
  faq: [["Is the start date counted when adding days?", "No. Day one is the next working day after the start date."], ["How long a range is supported?", "Up to 100 years, with up to 40 entered holidays."]],
  related: ["date-difference", "time-card", "age"],
  articles: [link("/blog/best-productivity-apps-iphone-android-ranked", "Best productivity apps for iPhone and Android")],
  references: [link("https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/", "US Office of Personnel Management: federal holidays")],
});

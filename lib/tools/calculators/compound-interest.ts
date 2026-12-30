import { article, defineTool, link, select } from "./define";
import { currencyInput, moneyInput, percentInput } from "./shared";

export const compoundInterestCalculator = defineTool({
  id: "compound-interest",
  category: "finance",
  title: "Compound Interest Calculator",
  shortTitle: "Compound interest",
  description: "Project a balance with monthly deposits, choose the compounding frequency, compare three interest rates and see the result in today's money.",
  keywords: ["compound interest calculator", "compound interest with monthly contributions", "daily compound interest", "apy growth calculator"],
  icon: "trending-up",
  popular: true,
  inputs: [
    currencyInput(),
    moneyInput("principal", "Starting balance", "10000"),
    moneyInput("monthly", "Monthly deposit", "200"),
    percentInput("ratePct", "Annual interest rate (%)", "7"),
    moneyInput("years", "Years", "10", undefined, { max: 100, step: 0.5 }),
    select("compounding", "Compounding", [["12", "Monthly"], ["365", "Daily"], ["4", "Quarterly"], ["1", "Annually"]]),
    select("timing", "Deposit timing", [["end", "End of month"], ["start", "Start of month"]]),
    percentInput("inflationPct", "Inflation assumption (%)", "0", "Optional adjustment used only for the today's-money figure."),
  ],
  formula: "Balance = P(1+i)^m + D × ((1+i)^m − 1) ÷ i, where i = (1+r/n)^(n/12) − 1",
  explain: "The nominal rate r compounds n times a year. Converting it to an equivalent monthly rate i lets monthly deposits work correctly with daily, quarterly or annual compounding.",
  example: { title: "10,000 plus 200 a month at 7% for 10 years", steps: ["The monthly rate is 7% ÷ 12 = 0.5833%.", "The 10,000 grows to about 20,096.61.", "120 deposits of 200 grow to about 34,616.96.", "Adding both gives 54,713.58."], result: "You deposit 34,000 and earn about 20,713.58 in interest." },
  howTo: ["Enter what you have now and what you can add each month.", "Use the nominal annual rate, not the APY, and pick how often it compounds.", "Open the year-by-year table to see when interest starts to outpace deposits.", "Compare the lower and higher rate rows before relying on one projection."],
  sections: [
    ["Why the rate scenarios matter", "A single projection looks more certain than it is. Savings rates move and investment returns arrive unevenly, so the table recalculates the same plan two percentage points lower and higher. If your goal only works in the higher row, the plan has little margin."],
    ["Nominal rate, APY and purchasing power", "APY already includes compounding, so entering an APY as the rate and then compounding it again slightly overstates growth. The calculator reports the APY implied by your rate so you can check it against an account disclosure.", "The today's-money figure divides the ending balance by assumed cumulative inflation. It does not change the balance; it shows what that balance might buy."],
  ],
  faq: [["Does daily compounding make a big difference?", "Usually not. At 7%, daily compounding yields about 7.25% a year against 7.23% for monthly. The rate, time and deposits matter far more."], ["Are taxes and fees included?", "No. Lower the rate by an expected fee, and consider tax separately because it depends on the account type and where you live."]],
  related: ["savings-goal", "simple-interest", "sip", "inflation"],
  articles: [article("best-budgeting-apps-ranked", "Best budgeting apps, ranked")],
  references: [link("https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator", "Investor.gov compound interest calculator")],
  disclaimer: "A projection at a constant rate, not a forecast or financial advice.",
});

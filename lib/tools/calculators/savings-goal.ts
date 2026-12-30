import { article, defineTool, link } from "./define";
import { currencyInput, moneyInput, percentInput } from "./shared";

export const savingsGoalCalculator = defineTool({
  id: "savings-goal",
  category: "finance",
  title: "Savings Goal Calculator",
  shortTitle: "Savings goal",
  description: "Find the monthly and weekly amount needed to reach a savings target, and see how moving the deadline changes what you must set aside.",
  keywords: ["savings goal calculator", "how much to save each month", "monthly savings calculator", "emergency fund savings plan"],
  icon: "target",
  inputs: [
    currencyInput(),
    moneyInput("goal", "Savings target", "20000"),
    moneyInput("current", "Already saved", "2000"),
    moneyInput("years", "Years until you need it", "3", undefined, { max: 80, step: 0.5 }),
    percentInput("ratePct", "Annual interest rate (%)", "4"),
  ],
  formula: "Monthly saving = (goal − current × (1+i)^m) × i ÷ ((1+i)^m − 1)",
  explain: "Your existing savings are grown first. Whatever is still missing is spread across the remaining months, allowing for interest on each deposit. i is the annual rate divided by 12.",
  example: { title: "Reach 20,000 in 3 years from 2,000 at 4%", steps: ["The 2,000 grows to about 2,254.54.", "The gap is about 17,745.46.", "Dividing by the 36-month annuity factor of 38.18 gives the deposit."], result: "Save about 464.77 a month." },
  howTo: ["Enter the target in the money of the day you will spend it.", "Add what is already set aside for this goal.", "Choose a realistic rate for where the money will sit.", "Use the deadline table if the monthly figure is too high."],
  sections: [
    ["Adjust the deadline before the rate", "Assuming a higher return makes the monthly number look easier without changing your finances. Extending the deadline or lowering the target are changes you control. The table shows what a year more or less does."],
    ["Short goals need safe money", "For a deposit or bill due within a few years, a market fall at the wrong moment matters more than a slightly higher average return. Use an insured savings or deposit rate for near-term goals."],
  ],
  faq: [["What if I already have enough?", "The required monthly saving shows as zero and the projected balance shows where your current money ends up."], ["Should I raise the target for inflation?", "Yes, if the price of what you are saving for is likely to rise. The inflation calculator estimates the future cost."]],
  related: ["compound-interest", "inflation", "sip", "credit-card-payoff"],
  articles: [article("best-budgeting-apps-ranked", "Best budgeting apps, ranked")],
  references: [link("https://www.investor.gov/financial-tools-calculators/calculators/savings-goal-calculator", "Investor.gov savings goal calculator")],
  disclaimer: "A planning estimate with a constant rate; taxes on interest are not deducted.",
});

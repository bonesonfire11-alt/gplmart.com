import type { CalculationResult, ParsedInputValues } from "../types";
import { invalid, money, num, numberValue, percent } from "./helpers";

export function calculateBreakEven(values: ParsedInputValues): CalculationResult {
  const fixedCosts = num(values, "fixedCosts");
  const unitPrice = num(values, "unitPrice");
  const variableCost = num(values, "variableCost");
  if (!Number.isFinite(fixedCosts) || fixedCosts < 0) return invalid({ fixedCosts: "Fixed costs cannot be negative." });
  if (!Number.isFinite(unitPrice) || unitPrice <= 0) return invalid({ unitPrice: "Unit price must be greater than zero." });
  if (!Number.isFinite(variableCost) || variableCost < 0) return invalid({ variableCost: "Variable cost cannot be negative." });

  const contribution = unitPrice - variableCost;
  if (contribution <= 0) {
    return invalid({
      unitPrice: "Unit price must be higher than variable cost per unit. At or below zero contribution margin, additional sales cannot cover fixed costs.",
    });
  }

  const breakEvenUnits = fixedCosts / contribution;
  const breakEvenRevenue = breakEvenUnits * unitPrice;
  const contributionRatio = (contribution / unitPrice) * 100;
  const wholeUnits = Math.ceil(breakEvenUnits);

  const unitPoints = new Set<number>([0, wholeUnits]);
  const quarterStep = Math.max(1, Math.ceil(wholeUnits / 4));
  for (const units of [quarterStep, quarterStep * 2, quarterStep * 3, quarterStep * 4, wholeUnits * 2]) {
    if (units >= 0) unitPoints.add(units);
  }
  const rows = [...unitPoints]
    .sort((a, b) => a - b)
    .slice(0, 8)
    .map((units) => ({
      label: `${units.toLocaleString("en-US")} units`,
      values: [money(units * unitPrice), money(units * contribution - fixedCosts)],
    }));

  return {
    errors: {},
    results: [
      { label: "Break-even units", value: numberValue(breakEvenUnits, 2), primary: true, help: "Exact units needed to cover fixed costs." },
      { label: "Whole units to sell", value: numberValue(wholeUnits, 0), primary: true, help: "Rounded up because partial units usually cannot be sold." },
      { label: "Break-even revenue", value: money(breakEvenRevenue), help: "Revenue at the exact break-even point." },
      { label: "Contribution margin per unit", value: money(contribution), help: "Unit price minus variable cost." },
      { label: "Contribution margin ratio", value: percent(contributionRatio), help: "Contribution margin divided by unit price." },
    ],
    note:
      fixedCosts === 0
        ? "Fixed costs are zero, so the operation breaks even immediately as long as each unit contributes positive margin."
        : "Below the break-even point each additional sale reduces the loss. Above it, each additional sale adds the contribution margin as profit, before taxes and non-unit overhead changes.",
    table: {
      caption: "Profit at different sales volumes",
      columns: ["Sales volume", "Revenue", "Profit or loss"],
      rows,
    },
  };
}

import { calculateBreakEven } from "./calculation-functions/break-even";
import { calculateMarkup } from "./calculation-functions/markup";
import { calculatePercentage } from "./calculation-functions/percentage";
import { calculateProfitMargin } from "./calculation-functions/profit-margin";
import { calculateRoas } from "./calculation-functions/roas";
import { parseCalculatorInputs, visibleCalculatorInputs } from "./input-engine";
import type { CalculatorRuntimeDefinition, CalculationResult, RawInputValues } from "./types";

export { calculateBreakEven, calculateMarkup, calculatePercentage, calculateProfitMargin, calculateRoas, parseCalculatorInputs, visibleCalculatorInputs };

export function runCalculator(definition: CalculatorRuntimeDefinition, raw: RawInputValues): CalculationResult {
  const parsed = parseCalculatorInputs(definition, raw);
  if (Object.keys(parsed.errors).length > 0) return { errors: parsed.errors, results: [] };

  switch (definition.id) {
    case "profit-margin":
      return calculateProfitMargin(parsed.values);
    case "markup":
      return calculateMarkup(parsed.values);
    case "roas":
      return calculateRoas(parsed.values);
    case "break-even":
      return calculateBreakEven(parsed.values);
    case "percentage":
      return calculatePercentage(parsed.values);
  }
}

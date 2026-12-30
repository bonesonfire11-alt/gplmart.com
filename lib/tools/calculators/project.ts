import type { CalculatorDefinition } from "../types";
import { defineTool, type ToolSpec } from "./define";
import { systemSelect } from "./measure";
import { currencyInput } from "./shared";

/** Material estimators share the unit system, currency and estimate disclaimer. */
export function defineProject(spec: ToolSpec): CalculatorDefinition {
  return defineTool({
    disclaimer: "A material and cost estimate from the values entered. Product specifications, site conditions and supplier pricing vary. It is not a structural, safety or code assessment. Default prices are illustrative placeholders, not current market rates.",
    articles: [],
    ...spec,
    inputs: [systemSelect(), currencyInput(), ...spec.inputs],
  });
}

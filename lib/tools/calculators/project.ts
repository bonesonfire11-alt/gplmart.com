import type { CalculatorDefinition } from "../types";
import { article, defineTool, type ToolSpec } from "./define";
import { systemSelect } from "./measure";
import { currencyInput } from "./shared";

/** Material estimators share the unit system, currency, budgeting link and estimate disclaimer. */
export function defineProject(spec: ToolSpec): CalculatorDefinition {
  return defineTool({
    disclaimer: "A material and cost estimate from the values entered. Product specifications, site conditions and supplier pricing vary. It is not a structural, safety or code assessment.",
    articles: [article("best-budgeting-apps-ranked", "Best budgeting apps, ranked")],
    ...spec,
    inputs: [systemSelect(), currencyInput(), ...spec.inputs],
  });
}

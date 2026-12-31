"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateApplianceCostComparison } from "@/lib/tools/calculation-functions/energy";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function ApplianceCostComparisonRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateApplianceCostComparison} />;
}

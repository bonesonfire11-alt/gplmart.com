"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateGeneratorFuelCost } from "@/lib/tools/calculation-functions/energy";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function GeneratorFuelCostRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateGeneratorFuelCost} />;
}

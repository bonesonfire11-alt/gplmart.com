"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateFuelCost } from "@/lib/tools/calculation-functions/automotive";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function FuelCostRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateFuelCost} />;
}

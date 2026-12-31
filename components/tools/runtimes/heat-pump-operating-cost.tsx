"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateHeatPumpOperatingCost } from "@/lib/tools/calculation-functions/energy";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function HeatPumpOperatingCostRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateHeatPumpOperatingCost} />;
}

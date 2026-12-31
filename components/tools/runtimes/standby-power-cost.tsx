"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateStandbyPowerCost } from "@/lib/tools/calculation-functions/energy";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function StandbyPowerCostRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateStandbyPowerCost} />;
}

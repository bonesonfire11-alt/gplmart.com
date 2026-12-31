"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateEvChargingCost } from "@/lib/tools/calculation-functions/automotive";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function EvChargingCostRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateEvChargingCost} />;
}

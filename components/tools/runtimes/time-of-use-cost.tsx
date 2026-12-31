"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateTimeOfUseCost } from "@/lib/tools/calculation-functions/energy";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function TimeOfUseCostRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateTimeOfUseCost} />;
}

"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateBatteryRuntime } from "@/lib/tools/calculation-functions/energy";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function BatteryRuntimeRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateBatteryRuntime} />;
}

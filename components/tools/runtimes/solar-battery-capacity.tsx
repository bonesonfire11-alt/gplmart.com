"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateSolarBatteryCapacity } from "@/lib/tools/calculation-functions/energy";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function SolarBatteryCapacityRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateSolarBatteryCapacity} />;
}

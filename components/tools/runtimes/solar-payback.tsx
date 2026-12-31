"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateSolarPayback } from "@/lib/tools/calculation-functions/energy";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function SolarPaybackRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateSolarPayback} />;
}

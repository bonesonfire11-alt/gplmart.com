"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateCpm } from "@/lib/tools/calculation-functions/cpm";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function CpmRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateCpm} />;
}

"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateInsulation } from "@/lib/tools/calculation-functions/interiors";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function InsulationRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateInsulation} />;
}

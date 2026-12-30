"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateGpa } from "@/lib/tools/calculation-functions/everyday";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function GpaRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateGpa} />;
}

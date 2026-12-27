"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateCpa } from "@/lib/tools/calculation-functions/cpa";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function CpaRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateCpa} />;
}

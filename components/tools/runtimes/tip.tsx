"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateTip } from "@/lib/tools/calculation-functions/everyday";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function TipRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateTip} />;
}

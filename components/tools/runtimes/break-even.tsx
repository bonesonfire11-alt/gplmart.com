"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateBreakEven } from "@/lib/tools/calculation-functions/break-even";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function BreakEvenRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateBreakEven} />;
}

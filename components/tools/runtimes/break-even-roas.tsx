"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateBreakEvenRoas } from "@/lib/tools/calculation-functions/break-even-roas";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function BreakEvenRoasRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateBreakEvenRoas} />;
}

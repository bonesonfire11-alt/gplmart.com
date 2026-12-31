"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateConcrete } from "@/lib/tools/calculation-functions/bulk";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function ConcreteRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateConcrete} />;
}

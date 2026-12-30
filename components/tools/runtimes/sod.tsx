"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateSod } from "@/lib/tools/calculation-functions/garden";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function SodRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateSod} />;
}

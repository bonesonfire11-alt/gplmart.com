"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateLawnSeed } from "@/lib/tools/calculation-functions/garden";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function LawnSeedRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateLawnSeed} />;
}

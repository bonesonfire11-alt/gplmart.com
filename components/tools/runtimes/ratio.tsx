"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateRatio } from "@/lib/tools/calculation-functions/everyday";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function RatioRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateRatio} />;
}

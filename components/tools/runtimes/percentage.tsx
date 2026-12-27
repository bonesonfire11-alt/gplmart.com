"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculatePercentage } from "@/lib/tools/calculation-functions/percentage";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function PercentageRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculatePercentage} />;
}

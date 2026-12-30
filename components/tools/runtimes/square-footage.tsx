"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateSquareFootage } from "@/lib/tools/calculation-functions/surfaces";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function SquareFootageRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateSquareFootage} />;
}

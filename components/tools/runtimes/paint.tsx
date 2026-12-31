"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculatePaint } from "@/lib/tools/calculation-functions/surfaces";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function PaintRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculatePaint} />;
}

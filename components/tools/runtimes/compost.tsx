"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateCompost } from "@/lib/tools/calculation-functions/bulk";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function CompostRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateCompost} />;
}

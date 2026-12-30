"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateAge } from "@/lib/tools/calculation-functions/datetime";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function AgeRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateAge} />;
}

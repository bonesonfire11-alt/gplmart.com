"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateBusinessDays } from "@/lib/tools/calculation-functions/datetime";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function BusinessDaysRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateBusinessDays} />;
}

"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateDateDifference } from "@/lib/tools/calculation-functions/datetime";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function DateDifferenceRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateDateDifference} />;
}

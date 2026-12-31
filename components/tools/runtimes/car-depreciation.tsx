"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateCarDepreciation } from "@/lib/tools/calculation-functions/automotive";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function CarDepreciationRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateCarDepreciation} />;
}

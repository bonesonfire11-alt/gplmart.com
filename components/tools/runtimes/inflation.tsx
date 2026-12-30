"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateInflation } from "@/lib/tools/calculation-functions/growth";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function InflationRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateInflation} />;
}

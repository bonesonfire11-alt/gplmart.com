"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateBulkMaterial } from "@/lib/tools/calculation-functions/bulk";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function TopsoilRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateBulkMaterial} />;
}

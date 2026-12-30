"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateAsphalt } from "@/lib/tools/calculation-functions/bulk";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function AsphaltRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateAsphalt} />;
}

"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculatePaver } from "@/lib/tools/calculation-functions/outdoors";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function PaverRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculatePaver} />;
}

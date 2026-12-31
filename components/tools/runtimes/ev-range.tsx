"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateEvRange } from "@/lib/tools/calculation-functions/automotive";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function EvRangeRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateEvRange} />;
}

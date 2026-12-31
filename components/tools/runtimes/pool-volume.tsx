"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculatePoolVolume } from "@/lib/tools/calculation-functions/garden";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function PoolVolumeRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculatePoolVolume} />;
}

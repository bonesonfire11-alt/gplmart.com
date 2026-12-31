"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculatePondVolume } from "@/lib/tools/calculation-functions/garden";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function PondVolumeRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculatePondVolume} />;
}

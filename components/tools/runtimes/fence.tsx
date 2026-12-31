"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateFence } from "@/lib/tools/calculation-functions/outdoors";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function FenceRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateFence} />;
}

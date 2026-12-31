"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateTimeDuration } from "@/lib/tools/calculation-functions/datetime";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function TimeDurationRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateTimeDuration} />;
}

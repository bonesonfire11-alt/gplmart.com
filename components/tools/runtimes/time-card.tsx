"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateTimeCard } from "@/lib/tools/calculation-functions/datetime";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function TimeCardRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateTimeCard} />;
}

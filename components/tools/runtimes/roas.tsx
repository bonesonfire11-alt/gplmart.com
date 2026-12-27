"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateRoas } from "@/lib/tools/calculation-functions/roas";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function RoasRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateRoas} />;
}

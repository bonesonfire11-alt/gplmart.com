"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateFlooring } from "@/lib/tools/calculation-functions/surfaces";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function FlooringRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateFlooring} />;
}

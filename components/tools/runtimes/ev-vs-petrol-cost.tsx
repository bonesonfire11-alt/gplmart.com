"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateEvVsPetrolCost } from "@/lib/tools/calculation-functions/automotive";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function EvVsPetrolCostRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateEvVsPetrolCost} />;
}

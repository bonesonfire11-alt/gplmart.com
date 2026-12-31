"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateCarOwnershipCost } from "@/lib/tools/calculation-functions/automotive";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function CarOwnershipCostRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateCarOwnershipCost} />;
}

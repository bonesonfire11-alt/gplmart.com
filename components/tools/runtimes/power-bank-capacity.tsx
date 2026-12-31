"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculatePowerBankCapacity } from "@/lib/tools/calculation-functions/energy";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function PowerBankCapacityRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculatePowerBankCapacity} />;
}

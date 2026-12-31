"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateElectricityBill } from "@/lib/tools/calculation-functions/energy";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function ElectricityBillRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateElectricityBill} />;
}

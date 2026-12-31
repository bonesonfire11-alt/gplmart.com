"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateAcElectricityCost } from "@/lib/tools/calculation-functions/energy";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function AcElectricityCostRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateAcElectricityCost} />;
}

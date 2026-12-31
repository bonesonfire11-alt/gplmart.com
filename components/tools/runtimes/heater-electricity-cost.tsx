"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateHeaterElectricityCost } from "@/lib/tools/calculation-functions/energy";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function HeaterElectricityCostRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateHeaterElectricityCost} />;
}

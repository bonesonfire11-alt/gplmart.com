"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateUnitPrice } from "@/lib/tools/calculation-functions/everyday";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function UnitPriceRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateUnitPrice} />;
}

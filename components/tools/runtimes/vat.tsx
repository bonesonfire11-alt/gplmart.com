"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateVat } from "@/lib/tools/calculation-functions/vat";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function VatRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateVat} />;
}

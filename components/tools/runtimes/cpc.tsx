"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateCpc } from "@/lib/tools/calculation-functions/cpc";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function CpcRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateCpc} />;
}

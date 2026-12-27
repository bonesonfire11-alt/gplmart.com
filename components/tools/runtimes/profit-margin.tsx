"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateProfitMargin } from "@/lib/tools/calculation-functions/profit-margin";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function ProfitMarginRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateProfitMargin} />;
}

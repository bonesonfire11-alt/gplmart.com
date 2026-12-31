"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateMortgage } from "@/lib/tools/calculation-functions/loans";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function MortgageRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateMortgage} />;
}

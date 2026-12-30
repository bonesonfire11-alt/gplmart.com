"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateCompoundInterest } from "@/lib/tools/calculation-functions/growth";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function CompoundInterestRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateCompoundInterest} />;
}

"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateSimpleInterest } from "@/lib/tools/calculation-functions/growth";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function SimpleInterestRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateSimpleInterest} />;
}

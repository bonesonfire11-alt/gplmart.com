"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateCarLoan } from "@/lib/tools/calculation-functions/automotive";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function CarLoanRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateCarLoan} />;
}

"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateLoanEmi } from "@/lib/tools/calculation-functions/loans";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function LoanEmiRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateLoanEmi} />;
}

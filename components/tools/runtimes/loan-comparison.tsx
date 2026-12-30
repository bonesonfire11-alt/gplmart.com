"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateLoanComparison } from "@/lib/tools/calculation-functions/loans";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function LoanComparisonRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateLoanComparison} />;
}

"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateCreditCardPayoff } from "@/lib/tools/calculation-functions/loans";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function CreditCardPayoffRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateCreditCardPayoff} />;
}

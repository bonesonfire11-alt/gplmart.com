"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateSip } from "@/lib/tools/calculation-functions/growth";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function SipRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateSip} />;
}

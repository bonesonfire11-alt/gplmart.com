"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateCarLease } from "@/lib/tools/calculation-functions/automotive";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function CarLeaseRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateCarLease} />;
}

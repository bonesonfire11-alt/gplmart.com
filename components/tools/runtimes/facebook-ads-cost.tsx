"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateFacebookAdsCost } from "@/lib/tools/calculation-functions/facebook-ads-cost";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function FacebookAdsCostRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateFacebookAdsCost} />;
}

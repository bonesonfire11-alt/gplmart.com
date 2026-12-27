"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateDropshippingProfit } from "@/lib/tools/calculation-functions/dropshipping-profit";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function DropshippingProfitRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateDropshippingProfit} />;
}

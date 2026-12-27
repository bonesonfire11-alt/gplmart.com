"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateDiscount } from "@/lib/tools/calculation-functions/discount";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function DiscountRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateDiscount} />;
}

"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateSalesTax } from "@/lib/tools/calculation-functions/sales-tax";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function SalesTaxRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateSalesTax} />;
}

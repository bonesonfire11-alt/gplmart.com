"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateProductPricing } from "@/lib/tools/calculation-functions/product-pricing";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function ProductPricingRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateProductPricing} />;
}

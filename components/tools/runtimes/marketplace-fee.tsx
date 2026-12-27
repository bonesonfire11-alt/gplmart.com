"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateMarketplaceFee } from "@/lib/tools/calculation-functions/marketplace-fee";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function MarketplaceFeeRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateMarketplaceFee} />;
}

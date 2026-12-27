"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateShopifyProfit } from "@/lib/tools/calculation-functions/shopify-profit";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function ShopifyProfitRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateShopifyProfit} />;
}

"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateShopifyFee } from "@/lib/tools/calculation-functions/shopify-fee";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function ShopifyFeeRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateShopifyFee} />;
}

"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateAdsenseRevenue } from "@/lib/tools/calculation-functions/adsense-revenue";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function AdsenseRevenueRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateAdsenseRevenue} />;
}

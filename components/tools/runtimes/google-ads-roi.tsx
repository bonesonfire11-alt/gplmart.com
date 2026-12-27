"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateGoogleAdsRoi } from "@/lib/tools/calculation-functions/google-ads-roi";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function GoogleAdsRoiRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateGoogleAdsRoi} />;
}

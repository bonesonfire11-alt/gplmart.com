"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateEmailMarketingRoi } from "@/lib/tools/calculation-functions/email-marketing-roi";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function EmailMarketingRoiRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateEmailMarketingRoi} />;
}

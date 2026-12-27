"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateConversionRate } from "@/lib/tools/calculation-functions/conversion-rate";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function ConversionRateRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateConversionRate} />;
}

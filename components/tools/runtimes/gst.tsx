"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateGst } from "@/lib/tools/calculation-functions/gst";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function GstRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateGst} />;
}

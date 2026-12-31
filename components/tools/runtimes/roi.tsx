"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateRoi } from "@/lib/tools/calculation-functions/growth";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function RoiRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateRoi} />;
}

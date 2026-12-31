"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateRoofing } from "@/lib/tools/calculation-functions/outdoors";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function RoofingRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateRoofing} />;
}

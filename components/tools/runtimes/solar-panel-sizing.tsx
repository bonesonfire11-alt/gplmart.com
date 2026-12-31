"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateSolarPanelSizing } from "@/lib/tools/calculation-functions/energy";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function SolarPanelSizingRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateSolarPanelSizing} />;
}

"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateMortar } from "@/lib/tools/calculation-functions/masonry";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function MortarRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateMortar} />;
}

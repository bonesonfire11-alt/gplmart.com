"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateMasonryUnits } from "@/lib/tools/calculation-functions/masonry";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function ConcreteBlockRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateMasonryUnits} />;
}

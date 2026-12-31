"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateDrywall } from "@/lib/tools/calculation-functions/interiors";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function DrywallRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateDrywall} />;
}

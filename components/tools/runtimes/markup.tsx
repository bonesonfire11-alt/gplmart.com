"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateMarkup } from "@/lib/tools/calculation-functions/markup";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function MarkupRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateMarkup} />;
}

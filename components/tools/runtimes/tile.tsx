"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateTile } from "@/lib/tools/calculation-functions/surfaces";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function TileRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateTile} />;
}

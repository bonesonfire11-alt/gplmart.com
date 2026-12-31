"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateRaisedBedSoil } from "@/lib/tools/calculation-functions/bulk";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function RaisedBedSoilRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateRaisedBedSoil} />;
}

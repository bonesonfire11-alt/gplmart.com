"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateEvChargingTime } from "@/lib/tools/calculation-functions/automotive";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function EvChargingTimeRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateEvChargingTime} />;
}

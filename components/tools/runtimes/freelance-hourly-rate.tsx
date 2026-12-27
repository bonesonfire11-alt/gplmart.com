"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateFreelanceHourlyRate } from "@/lib/tools/calculation-functions/freelance-hourly-rate";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function FreelanceHourlyRateRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateFreelanceHourlyRate} />;
}

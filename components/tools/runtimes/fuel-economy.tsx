"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateFuelEconomy } from "@/lib/tools/calculation-functions/automotive";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function FuelEconomyRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateFuelEconomy} />;
}

"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateCustomerLifetimeValue } from "@/lib/tools/calculation-functions/customer-lifetime-value";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function CustomerLifetimeValueRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateCustomerLifetimeValue} />;
}

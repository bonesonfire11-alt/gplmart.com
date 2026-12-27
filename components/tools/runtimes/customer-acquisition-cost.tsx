"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateCustomerAcquisitionCost } from "@/lib/tools/calculation-functions/customer-acquisition-cost";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function CustomerAcquisitionCostRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateCustomerAcquisitionCost} />;
}

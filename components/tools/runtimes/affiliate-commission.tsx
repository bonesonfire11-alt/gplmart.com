"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateAffiliateCommission } from "@/lib/tools/calculation-functions/affiliate-commission";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function AffiliateCommissionRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateAffiliateCommission} />;
}

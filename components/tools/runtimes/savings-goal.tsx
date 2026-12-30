"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateSavingsGoal } from "@/lib/tools/calculation-functions/growth";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function SavingsGoalRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateSavingsGoal} />;
}

"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateGrade } from "@/lib/tools/calculation-functions/everyday";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function GradeRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateGrade} />;
}

"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateHourlyToAnnualSalary } from "@/lib/tools/calculation-functions/hourly-to-annual-salary";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function HourlyToAnnualSalaryRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateHourlyToAnnualSalary} />;
}

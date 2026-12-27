"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculatePaymentProcessingFee } from "@/lib/tools/calculation-functions/payment-processing-fee";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function PaymentProcessingFeeRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculatePaymentProcessingFee} />;
}

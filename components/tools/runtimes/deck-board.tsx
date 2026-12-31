"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateDeckBoards } from "@/lib/tools/calculation-functions/outdoors";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function DeckBoardRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateDeckBoards} />;
}

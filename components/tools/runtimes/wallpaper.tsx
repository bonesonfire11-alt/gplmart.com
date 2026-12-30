"use client";

import { CalculatorEngine } from "../calculator-engine";
import { calculateWallpaper } from "@/lib/tools/calculation-functions/interiors";
import type { CalculatorRuntimeDefinition } from "@/lib/tools/types";

export default function WallpaperRuntime({ definition }: { definition: CalculatorRuntimeDefinition }) {
  return <CalculatorEngine definition={definition} calculate={calculateWallpaper} />;
}

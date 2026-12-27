export interface UnitDefinition {
  id: string;
  label: string;
  system: "metric" | "imperial" | "other";
  toBase: number;
}

export interface UnitGroup {
  dimension: string;
  baseUnit: string;
  units: UnitDefinition[];
}

export const measurementUnitGroups: UnitGroup[] = [
  {
    dimension: "length",
    baseUnit: "m",
    units: [
      { id: "mm", label: "Millimeters", system: "metric", toBase: 0.001 },
      { id: "cm", label: "Centimeters", system: "metric", toBase: 0.01 },
      { id: "m", label: "Meters", system: "metric", toBase: 1 },
      { id: "km", label: "Kilometers", system: "metric", toBase: 1000 },
      { id: "in", label: "Inches", system: "imperial", toBase: 0.0254 },
      { id: "ft", label: "Feet", system: "imperial", toBase: 0.3048 },
      { id: "yd", label: "Yards", system: "imperial", toBase: 0.9144 },
      { id: "mi", label: "Miles", system: "imperial", toBase: 1609.344 },
    ],
  },
  {
    dimension: "weight",
    baseUnit: "kg",
    units: [
      { id: "g", label: "Grams", system: "metric", toBase: 0.001 },
      { id: "kg", label: "Kilograms", system: "metric", toBase: 1 },
      { id: "t", label: "Metric tonnes", system: "metric", toBase: 1000 },
      { id: "oz", label: "Ounces", system: "imperial", toBase: 0.028349523125 },
      { id: "lb", label: "Pounds", system: "imperial", toBase: 0.45359237 },
    ],
  },
  {
    dimension: "volume",
    baseUnit: "l",
    units: [
      { id: "ml", label: "Milliliters", system: "metric", toBase: 0.001 },
      { id: "l", label: "Liters", system: "metric", toBase: 1 },
      { id: "floz", label: "US fluid ounces", system: "imperial", toBase: 0.0295735295625 },
      { id: "gal", label: "US gallons", system: "imperial", toBase: 3.785411784 },
    ],
  },
];

export function convertMeasurement(input: number, fromUnit: string, toUnit: string, group: UnitGroup): number | null {
  if (!Number.isFinite(input)) return null;
  const from = group.units.find((unit) => unit.id === fromUnit);
  const to = group.units.find((unit) => unit.id === toUnit);
  if (!from || !to) return null;
  return (input * from.toBase) / to.toBase;
}

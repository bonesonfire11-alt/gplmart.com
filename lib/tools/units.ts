import type { MeasurementSystem, UnitDimension } from "./types";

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

interface SystemUnit {
  label: string;
  /** SI value of one unit. */
  si: number;
}

const FOOT = 0.3048;
const INCH = 0.0254;
const POUND = 0.45359237;
export const US_GALLON_LITERS = 3.785411784;
export const IMPERIAL_GALLON_LITERS = 4.54609;
export const SHORT_TON_KG = 2000 * POUND;
export const CUBIC_FOOT_M3 = FOOT ** 3;
export const CUBIC_YARD_M3 = 27 * CUBIC_FOOT_M3;
export const SQUARE_FOOT_M2 = FOOT ** 2;

export const systemUnits: Record<UnitDimension, Record<MeasurementSystem, SystemUnit>> = {
  length: { metric: { label: "m", si: 1 }, imperial: { label: "ft", si: FOOT } },
  small: { metric: { label: "cm", si: 0.01 }, imperial: { label: "in", si: INCH } },
  area: { metric: { label: "m²", si: 1 }, imperial: { label: "ft²", si: SQUARE_FOOT_M2 } },
  volume: { metric: { label: "L", si: 0.001 }, imperial: { label: "US gal", si: US_GALLON_LITERS / 1000 } },
  capacity: { metric: { label: "L", si: 0.001 }, imperial: { label: "ft³", si: CUBIC_FOOT_M3 } },
  mass: { metric: { label: "kg", si: 1 }, imperial: { label: "lb", si: POUND } },
  density: { metric: { label: "kg/m³", si: 1 }, imperial: { label: "lb/ft³", si: POUND / CUBIC_FOOT_M3 } },
  coverage: { metric: { label: "m² per L", si: 1000 }, imperial: { label: "ft² per US gal", si: SQUARE_FOOT_M2 / (US_GALLON_LITERS / 1000) } },
  pricePerArea: { metric: { label: "per m²", si: 1 }, imperial: { label: "per ft²", si: 1 / SQUARE_FOOT_M2 } },
  pricePerVolume: { metric: { label: "per m³", si: 1 }, imperial: { label: "per yd³", si: 1 / CUBIC_YARD_M3 } },
  pricePerMass: { metric: { label: "per tonne", si: 1 / 1000 }, imperial: { label: "per US ton", si: 1 / SHORT_TON_KG } },
  perArea: { metric: { label: "g per m²", si: 0.001 }, imperial: { label: "lb per 1,000 ft²", si: POUND / (1000 * SQUARE_FOOT_M2) } },
};

export function toSi(input: number, dimension: UnitDimension, system: MeasurementSystem): number {
  return input * systemUnits[dimension][system].si;
}

export function fromSi(input: number, dimension: UnitDimension, system: MeasurementSystem): number {
  return input / systemUnits[dimension][system].si;
}

export function convertSystemValue(raw: string, dimension: UnitDimension, from: MeasurementSystem, to: MeasurementSystem): string {
  if (raw.trim() === "" || !Number.isFinite(Number(raw)) || from === to) return raw;
  return String(Number(fromSi(toSi(Number(raw), dimension, from), dimension, to).toPrecision(6)));
}

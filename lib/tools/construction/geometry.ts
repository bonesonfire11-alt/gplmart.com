import { toSi } from "../units";
import type { MeasurementSystem, ParsedRow, UnitDimension } from "../types";

export const rectangleArea = (length: number, width: number) => length * width;
export const circleArea = (diameter: number) => (Math.PI * diameter ** 2) / 4;
export const triangleArea = (base: number, height: number) => (base * height) / 2;
export const ovalArea = (length: number, width: number) => (Math.PI * length * width) / 4;
export const trapezoidArea = (a: number, b: number, height: number) => ((a + b) * height) / 2;

/** Reads row or top-level values in the visitor's measurement system and returns SI units. */
export function reader(record: Record<string, unknown>, system: MeasurementSystem) {
  return (key: string, dimension?: UnitDimension): number => {
    const value = Number(record[key] ?? 0);
    return dimension ? toSi(value, dimension, system) : value;
  };
}

/** Plan area in square meters for one measured shape. */
export function shapeArea(row: ParsedRow, system: MeasurementSystem): number {
  const m = reader(row, system);
  switch (row.shape) {
    case "circle":
      return circleArea(m("diameter", "length"));
    case "triangle":
      return triangleArea(m("length", "length"), m("width", "length"));
    case "oval":
      return ovalArea(m("length", "length"), m("width", "length"));
    case "trapezoid":
      return trapezoidArea(m("length", "length"), m("topLength", "length"), m("width", "length"));
    case "area":
      return m("area", "area");
    default:
      return rectangleArea(m("length", "length"), m("width", "length"));
  }
}

export const totalArea = (rows: ParsedRow[], system: MeasurementSystem) => rows.reduce((total, row) => total + shapeArea(row, system), 0);

/** Wall and optional ceiling area of a rectangular room, less standard door and window openings. */
export function roomSurface(row: ParsedRow, system: MeasurementSystem, doorArea: number, windowArea: number) {
  const m = reader(row, system);
  const length = m("length", "length");
  const width = m("width", "length");
  const walls = 2 * (length + width) * m("height", "length");
  const openings = Math.min(walls, m("doors") * doorArea + m("windows") * windowArea);
  const ceiling = row.ceiling === "yes" ? length * width : 0;
  return { walls: walls - openings, ceiling, openings, total: walls - openings + ceiling };
}

import type { NumberInput, ScalarInput, UnitDimension } from "../types";
import { rows, select, textField } from "./define";
import { countInput, moneyInput, percentInput } from "./shared";

export const systemSelect = () => select("system", "Measurement system", [["imperial", "Imperial (ft, in, US)"], ["metric", "Metric (m, cm, L, kg)"]], "Switching converts the values already entered.");

/** A measurement that converts with the system selector. Defaults are imperial. */
/** Default prices are placeholders, and the form has to say so beside each one. */
const illustrative = (value: string) => (Number(value) > 0 ? "Illustrative estimate, not a market price. Replace it with your quote." : undefined);

export const measure = (id: string, label: string, unit: UnitDimension, imperial: string, extra: Partial<NumberInput> = {}): NumberInput =>
  moneyInput(id, `${label} ({u})`, imperial, extra.help ?? (unit.startsWith("price") ? illustrative(imperial) : undefined), { step: 0.01, unit, ...extra });

export const price = (id: string, label: string, value = "0", extra: Partial<NumberInput> = {}) => moneyInput(id, label, value, extra.help ?? illustrative(value), extra);
export const waste = (value = "10", label = "Waste allowance (%)") => percentInput("wastePct", label, value);
export const count = (id: string, label: string, value: string, extra: Partial<NumberInput> = {}) => countInput(id, label, value, extra.help, extra);

export type Shape = "rectangle" | "circle" | "triangle" | "oval" | "trapezoid" | "area";
const names: Record<Shape, string> = { rectangle: "Rectangle", circle: "Circle", triangle: "Triangle", oval: "Oval", trapezoid: "Trapezoid", area: "Known area (irregular)" };
const on = (shapes: Shape[]) => ({ inputId: "shape", equals: shapes });

export function areaRows(rowLabel: string, shapes: Shape[], defaults: Record<string, string>[], extraColumns: ScalarInput[] = []) {
  const columns: ScalarInput[] = [
    textField("name", "Label"),
    select("shape", "Shape", shapes.map((shape) => [shape, names[shape]])),
    measure("length", "Length or base", "length", "10", { visibleWhen: on(["rectangle", "triangle", "oval", "trapezoid"]) }),
    measure("width", "Width or height", "length", "10", { visibleWhen: on(["rectangle", "triangle", "oval", "trapezoid"]) }),
  ];
  if (shapes.includes("trapezoid")) columns.push(measure("topLength", "Opposite side", "length", "8", { visibleWhen: on(["trapezoid"]) }));
  if (shapes.includes("circle")) columns.push(measure("diameter", "Diameter", "length", "10", { visibleWhen: on(["circle"]) }));
  if (shapes.includes("area")) columns.push(measure("area", "Area", "area", "100", { visibleWhen: on(["area"]) }));
  return rows("areas", `${rowLabel}s`, rowLabel, [...columns, ...extraColumns], defaults.map((row) => ({ shape: "rectangle", ...row })), { maxRows: 20 });
}

export const roomRows = (defaults: Record<string, string>[]) =>
  rows("rooms", "Rooms", "Room", [
    textField("name", "Label"),
    measure("length", "Length", "length", "12"),
    measure("width", "Width", "length", "10"),
    measure("height", "Wall height", "length", "8"),
    count("doors", "Doors", "1"),
    count("windows", "Windows", "1"),
    select("ceiling", "Include ceiling?", [["no", "No"], ["yes", "Yes"]]),
  ], defaults);

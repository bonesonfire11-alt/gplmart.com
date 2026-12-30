import type { CalculatorInput } from "../types";
import { rows, textField } from "./define";
import { count, measure, waste } from "./measure";

/** Walls, openings and unit dimensions shared by brick, block and mortar estimates. */
export function masonryInputs(unit: { length: string; height: string; width: string; joint: string }, wastePct: string): CalculatorInput[] {
  return [
    rows("walls", "Walls", "Wall", [textField("name", "Label"), measure("length", "Length", "length", "20"), measure("height", "Height", "length", "8")], [{ length: "20", height: "8" }]),
    rows("openings", "Openings to deduct", "Opening", [measure("width", "Width", "length", "3"), measure("height", "Height", "length", "7"), count("quantity", "Quantity", "1")], [{ width: "3", height: "7", quantity: "1" }], { minRows: 0 }),
    measure("unitLength", "Unit length", "small", unit.length),
    measure("unitHeight", "Unit face height", "small", unit.height),
    measure("unitWidth", "Unit depth", "small", unit.width),
    measure("joint", "Mortar joint", "small", unit.joint),
    count("wythes", "Wall thickness in units (layers)", "1", { min: 1, max: 4 }),
    waste(wastePct),
  ];
}

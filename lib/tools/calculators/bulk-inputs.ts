import type { CalculatorInput } from "../types";
import { areaRows, measure, price, waste } from "./measure";

/** Inputs shared by loose landscaping materials; only the defaults differ. */
export function bulkInputs(o: { size: [string, string]; depth: string; density: string; allowance: string; allowanceLabel: string; bag: string; bagPrice: string; bulkPrice: string }): CalculatorInput[] {
  return [
    areaRows("Area", ["rectangle", "circle", "triangle", "area"], [{ length: o.size[0], width: o.size[1] }]),
    measure("depth", "Depth", "small", o.depth),
    waste(o.allowance, o.allowanceLabel),
    measure("density", "Density", "density", o.density, { help: "Moisture and source change weight. Ask your supplier." }),
    measure("bagSize", "Bag volume", "capacity", o.bag),
    price("bagPrice", "Price per bag", o.bagPrice),
    measure("bulkPrice", "Bulk price", "pricePerVolume", o.bulkPrice),
    price("delivery", "Bulk delivery fee", "0"),
  ];
}

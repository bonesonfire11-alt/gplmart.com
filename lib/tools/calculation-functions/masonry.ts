import { packagesNeeded, purchaseTotal, shoppingList, wholeUnits, withWaste, type Purchase } from "../construction/materials";
import { reader, rectangleArea } from "../construction/geometry";
import { CUBIC_FOOT_M3, CUBIC_YARD_M3, toSi } from "../units";
import type { CalculationResult, ParsedInputValues } from "../types";
import { invalid, money, num, numberValue, rowsValue } from "./helpers";
import { areaResults, rowNames, systemOf } from "./surfaces";

/** Net wall area and the units that fill it, including one mortar joint per face dimension. */
function wallTakeoff(v: ParsedInputValues) {
  const system = systemOf(v);
  const walls = rowsValue(v, "walls");
  const openingArea = rowsValue(v, "openings").reduce((t, row) => {
    const m = reader(row, system);
    return t + rectangleArea(m("width", "length"), m("height", "length")) * m("quantity");
  }, 0);
  const gross = walls.map((row) => rectangleArea(reader(row, system)("length", "length"), reader(row, system)("height", "length")));
  const net = gross.reduce((a, b) => a + b, 0) - openingArea;
  const size = (key: string) => toSi(num(v, key), "small", system);
  const [length, height, width, joint] = [size("unitLength"), size("unitHeight"), size("unitWidth"), size("joint")];
  const face = (length + joint) * (height + joint);
  return { walls, gross, openingArea, net, length, height, width, joint, face, units: (net / face) * num(v, "wythes") };
}

function takeoffError(t: ReturnType<typeof wallTakeoff>) {
  if (!(t.length > 0 && t.height > 0 && t.width > 0)) return invalid({ unitLength: "Unit dimensions must be above zero." });
  if (t.net < 0) return invalid({ openings: "Openings are larger than the walls." });
  return null;
}

/** Brick and concrete block share one count; only their default unit sizes differ. */
export function calculateMasonryUnits(v: ParsedInputValues): CalculationResult {
  const t = wallTakeoff(v);
  const error = takeoffError(t);
  if (error) return error;
  const total = wholeUnits(withWaste(t.units, num(v, "wastePct")));
  const purchases: Purchase[] = [{ item: "Masonry units", quantity: total, unit: "unit", unitPrice: num(v, "unitPrice") }];
  return {
    errors: {},
    results: [
      { label: "Units to buy", value: numberValue(total, 0), primary: true },
      { label: "Units before waste", value: numberValue(wholeUnits(t.units), 0), primary: true },
      { label: "Units per m² of wall face", value: numberValue(num(v, "wythes") / t.face) },
      { label: "Units per ft² of wall face", value: numberValue((num(v, "wythes") / t.face) * 0.09290304) },
      ...areaResults("Net wall area", t.net),
      ...areaResults("Openings deducted", t.openingArea),
      { label: "Estimated unit cost", value: money(purchaseTotal(purchases)) },
    ],
    table: shoppingList(purchases),
    schedules: [{ caption: "Wall summary", columns: ["Wall", "Gross m²"], rows: rowNames(t.walls, "Wall").map((name, i) => ({ label: name, values: [numberValue(t.gross[i]!)] })) }],
  };
}

export function calculateMortar(v: ParsedInputValues): CalculationResult {
  const t = wallTakeoff(v);
  const error = takeoffError(t);
  if (error) return error;
  const bedWidth = v.bedding === "shell" ? Math.min(t.width, 2 * toSi(num(v, "shellWidth"), "small", systemOf(v))) : t.width;
  const net = t.units * (t.face - t.length * t.height) * bedWidth;
  const wet = withWaste(net, num(v, "wastePct"));
  const bagYield = toSi(num(v, "bagYield"), "capacity", systemOf(v));
  if (!(bagYield > 0)) return invalid({ bagYield: "Enter the yield printed on the bag." });
  const bags = packagesNeeded(wet, bagYield);
  const sandParts = num(v, "sandParts");
  const dry = wet * num(v, "dryFactor");
  const purchases: Purchase[] = [{ item: "Premixed mortar bags", quantity: bags, unit: "bag", unitPrice: num(v, "bagPrice") }];
  return {
    errors: {},
    results: [
      { label: "Mortar bags", value: numberValue(bags, 0), primary: true },
      { label: "Wet mortar (ft³)", value: numberValue(wet / CUBIC_FOOT_M3), primary: true },
      { label: "Wet mortar (m³)", value: numberValue(wet, 4) },
      { label: "Wet mortar (yd³)", value: numberValue(wet / CUBIC_YARD_M3, 3) },
      { label: "Site mix: cement (ft³)", value: numberValue(dry / (1 + sandParts) / CUBIC_FOOT_M3) },
      { label: "Site mix: sand (ft³)", value: numberValue((dry * sandParts) / (1 + sandParts) / CUBIC_FOOT_M3) },
      { label: "Units laid", value: numberValue(wholeUnits(t.units), 0) },
      { label: "Cost of premixed bags", value: money(purchaseTotal(purchases)) },
    ],
    table: shoppingList(purchases),
    note: "Premixed bags and site mixing are alternatives. Choose the mortar type your project or code requires.",
  };
}

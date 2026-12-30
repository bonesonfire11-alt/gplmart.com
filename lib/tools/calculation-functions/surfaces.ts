import { packagesNeeded, purchaseTotal, shoppingList, wholeUnits, withWaste, type Purchase } from "../construction/materials";
import { rectangleArea, roomSurface, shapeArea, totalArea } from "../construction/geometry";
import { fromSi, IMPERIAL_GALLON_LITERS, SQUARE_FOOT_M2, toSi, US_GALLON_LITERS } from "../units";
import type { CalculationResult, MeasurementSystem, ParsedInputValues } from "../types";
import { invalid, money, num, numberValue, rowsValue, text } from "./helpers";

export const systemOf = (v: ParsedInputValues): MeasurementSystem => (v.system === "metric" ? "metric" : "imperial");

export const areaResults = (label: string, m2: number) => [
  { label: `${label} (ft²)`, value: numberValue(m2 / SQUARE_FOOT_M2, 2) },
  { label: `${label} (m²)`, value: numberValue(m2, 2) },
];

export function areaSummary(names: string[], areas: number[]) {
  return { caption: "Area summary", columns: ["Area", "ft²", "m²"], rows: areas.map((a, i) => ({ label: names[i]!, values: [numberValue(a / SQUARE_FOOT_M2), numberValue(a)] })) };
}

export const rowNames = (rows: { name?: unknown }[], fallback: string) => rows.map((row, i) => String(row.name || `${fallback} ${i + 1}`));

export function calculateSquareFootage(v: ParsedInputValues): CalculationResult {
  const system = systemOf(v);
  const rows = rowsValue(v, "areas");
  const areas = rows.map((row) => shapeArea(row, system) * (row.operation === "subtract" ? -1 : 1));
  const total = areas.reduce((a, b) => a + b, 0);
  if (total < 0) return invalid({ areas: "Subtracted areas are larger than the added areas." });
  const sqft = total / SQUARE_FOOT_M2;
  return {
    errors: {},
    results: [
      { label: "Total area (ft²)", value: numberValue(sqft), primary: true },
      { label: "Total area (m²)", value: numberValue(total), primary: true },
      { label: "Square yards", value: numberValue(sqft / 9) },
      { label: "Acres", value: numberValue(sqft / 43560, 5) },
      { label: "Estimated cost", value: money(fromSiPrice(v, total)) },
    ],
    table: areaSummary(rowNames(rows, "Area"), areas),
  };
}

/** Cost of `m2` at the entered price per square foot or square meter. */
const fromSiPrice = (v: ParsedInputValues, m2: number) => fromSi(m2, "area", systemOf(v)) * num(v, "pricePerArea");

function coveringResult(v: ParsedInputValues, netM2: number, names: string[], areas: number[], pieces: number, piecesPerBox: number, boxes: number, boughtM2: number, extra: Purchase[] = []): CalculationResult {
  const installArea = fromSi(netM2, "area", systemOf(v));
  const purchases: Purchase[] = [
    { item: "Boxes of material", quantity: boxes, unit: "box", unitPrice: num(v, "boxPrice") },
    ...extra,
    { item: "Installation", quantity: installArea, unit: systemOf(v) === "metric" ? "m²" : "ft²", unitPrice: num(v, "installPrice") },
  ];
  return {
    errors: {},
    results: [
      { label: "Boxes to buy", value: numberValue(boxes, 0), primary: true },
      { label: "Pieces needed", value: numberValue(pieces, 0), primary: true },
      { label: "Spare pieces after full boxes", value: numberValue(boxes * piecesPerBox - pieces, 0) },
      ...areaResults("Floor area", netM2),
      { label: "Area purchased (m²)", value: numberValue(boughtM2) },
      { label: "Area purchased (ft²)", value: numberValue(boughtM2 / SQUARE_FOOT_M2) },
      { label: "Material and installation cost", value: money(purchaseTotal(purchases)) },
    ],
    table: shoppingList(purchases),
    schedules: [areaSummary(names, areas)],
  };
}

export function calculateTile(v: ParsedInputValues): CalculationResult {
  const system = systemOf(v);
  const rows = rowsValue(v, "areas");
  const areas = rows.map((row) => shapeArea(row, system));
  const net = totalArea(rows, system);
  const length = toSi(num(v, "tileLength"), "small", system);
  const width = toSi(num(v, "tileWidth"), "small", system);
  const joint = toSi(num(v, "joint"), "small", system);
  const perBox = Math.round(num(v, "perBox"));
  if (!(length > 0 && width > 0)) return invalid({ tileLength: "Tile dimensions must be above zero." });
  if (perBox < 1) return invalid({ perBox: "Enter at least one tile per box." });
  const pieces = wholeUnits(withWaste(net / rectangleArea(length + joint, width + joint), num(v, "wastePct")));
  const boxes = packagesNeeded(pieces, perBox);
  return coveringResult(v, net, rowNames(rows, "Room"), areas, pieces, perBox, boxes, boxes * perBox * length * width);
}

export function calculateFlooring(v: ParsedInputValues): CalculationResult {
  const system = systemOf(v);
  const rows = rowsValue(v, "areas");
  const areas = rows.map((row) => shapeArea(row, system));
  const net = totalArea(rows, system);
  const plank = rectangleArea(toSi(num(v, "plankLength"), "small", system), toSi(num(v, "plankWidth"), "small", system));
  const perBox = Math.round(num(v, "perBox"));
  if (!(plank > 0)) return invalid({ plankLength: "Plank dimensions must be above zero." });
  if (perBox < 1) return invalid({ perBox: "Enter at least one plank per box." });
  const required = withWaste(net, num(v, "wastePct"));
  const boxes = packagesNeeded(required, plank * perBox);
  const roll = toSi(num(v, "underlayRoll"), "area", system);
  const underlay: Purchase[] = roll > 0 ? [{ item: "Underlayment rolls", quantity: packagesNeeded(net, roll), unit: "roll", unitPrice: num(v, "underlayPrice") }] : [];
  return coveringResult(v, net, rowNames(rows, "Room"), areas, wholeUnits(required / plank), perBox, boxes, boxes * perBox * plank, underlay);
}

/** Cheapest mix of three can sizes covering `liters`; ties go to less leftover, then fewer cans. */
export function bestCans(liters: number, sizes: { size: number; price: number }[]): number[] {
  const usable = sizes.map((s) => (s.size > 0 ? s : { size: 0, price: 0 }));
  if (!(liters > 0) || usable.every((s) => !s.size)) return [0, 0, 0];
  const max = usable.map((s) => (s.size ? wholeUnits(liters / s.size) : 0));
  let best: number[] = [];
  let score = [Infinity, Infinity, Infinity];
  const largest = usable[0]!.size ? max[0]! : 0;
  for (let a = Math.max(0, largest - 40); a <= largest; a++) {
    const from = largest ? 0 : Math.max(0, max[1]! - 200);
    for (let b = from; b <= Math.min(max[1]!, from + 200); b++) {
      const rest = liters - a * usable[0]!.size - b * usable[1]!.size;
      const c = rest <= 1e-6 ? 0 : usable[2]!.size ? wholeUnits(rest / usable[2]!.size) : -1;
      if (c < 0) continue;
      const bought = a * usable[0]!.size + b * usable[1]!.size + c * usable[2]!.size;
      const next = [a * usable[0]!.price + b * usable[1]!.price + c * usable[2]!.price, bought - liters, a + b + c];
      const i = next.findIndex((value, index) => Math.abs(value - score[index]!) > 1e-6);
      if (i >= 0 && next[i]! < score[i]!) [best, score] = [[a, b, c], next];
    }
  }
  return best;
}

export function calculatePaint(v: ParsedInputValues): CalculationResult {
  const system = systemOf(v);
  const rows = rowsValue(v, "rooms");
  const coverage = toSi(num(v, "coverage"), "coverage", system);
  if (!(coverage > 0)) return invalid({ coverage: "Coverage must be above zero." });
  const rooms = rows.map((row) => roomSurface(row, system, toSi(num(v, "doorArea"), "area", system), toSi(num(v, "windowArea"), "area", system)));
  const area = rooms.reduce((t, r) => t + r.total, 0);
  // coverage is m² per m³ in SI
  const liters = withWaste((area * num(v, "coats") * 1000) / coverage, num(v, "wastePct"));
  const sizes = (["large", "medium", "small"] as const).map((key) => ({ size: toSi(num(v, `${key}Size`), "volume", system) * 1000, price: num(v, `${key}Price`) }));
  const smallest = Math.min(...sizes.filter((s) => s.size > 0).map((s) => s.size));
  if (!Number.isFinite(smallest)) return invalid({ largeSize: "Enter at least one container size." });
  if (liters / smallest > 100_000) return invalid({ largeSize: "This project is too large for the container sizes entered." });
  const cans = bestCans(liters, sizes);
  const unit = system === "metric" ? "L" : "US gal";
  const bought = cans.flatMap((quantity, i) => (quantity ? [{ label: `${Number(fromSi(sizes[i]!.size / 1000, "volume", system).toFixed(2))} ${unit}`, quantity, i }] : []));
  const purchases: Purchase[] = bought.map((c) => ({ item: `${c.label} container`, quantity: c.quantity, unit: "can", unitPrice: sizes[c.i]!.price }));
  return {
    errors: {},
    results: [
      { label: "Paint needed (US gal)", value: numberValue(liters / US_GALLON_LITERS), primary: true },
      { label: "Paint needed (L)", value: numberValue(liters), primary: true },
      { label: "Paint needed (imperial gal)", value: numberValue(liters / IMPERIAL_GALLON_LITERS) },
      { label: "Containers to buy", value: text(bought.map((c) => `${c.quantity} × ${c.label}`).join(" + ") || "None") },
      { label: "Leftover paint (L)", value: numberValue(Math.max(0, cans.reduce((t, n, i) => t + n * sizes[i]!.size, 0) - liters)) },
      ...areaResults("Paintable area", area),
      ...areaResults("Openings deducted", rooms.reduce((t, r) => t + r.openings, 0)),
      { label: "Estimated paint cost", value: money(purchaseTotal(purchases)) },
    ],
    table: shoppingList(purchases),
    schedules: [areaSummary(rowNames(rows, "Room"), rooms.map((r) => r.total))],
  };
}

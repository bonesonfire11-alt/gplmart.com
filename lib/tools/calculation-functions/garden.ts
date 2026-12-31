import { packagesNeeded, purchaseTotal, shoppingList, withWaste, type Purchase } from "../construction/materials";
import { circleArea, ovalArea, rectangleArea, shapeArea } from "../construction/geometry";
import { IMPERIAL_GALLON_LITERS, SQUARE_FOOT_M2, toSi, US_GALLON_LITERS } from "../units";
import type { CalculationResult, ParsedInputValues } from "../types";
import { invalid, money, num, numberValue, rowsValue, text } from "./helpers";
import { areaResults, areaSummary, rowNames, systemOf } from "./surfaces";

function lawn(v: ParsedInputValues) {
  const rows = rowsValue(v, "areas");
  const areas = rows.map((row) => shapeArea(row, systemOf(v)));
  return { names: rowNames(rows, "Lawn"), areas, area: areas.reduce((a, b) => a + b, 0) };
}

export function calculateLawnSeed(v: ParsedInputValues): CalculationResult {
  const system = systemOf(v);
  const { names, areas, area } = lawn(v);
  const rate = toSi(num(v, "rate"), "perArea", system) * (v.job === "overseed" ? num(v, "overseedPct") / 100 : 1);
  const bag = toSi(num(v, "bagWeight"), "mass", system);
  if (!(bag > 0)) return invalid({ bagWeight: "Enter the bag weight." });
  const kg = withWaste(area * rate, num(v, "wastePct"));
  const bags = packagesNeeded(kg, bag);
  const purchases: Purchase[] = [{ item: "Seed bags", quantity: bags, unit: "bag", unitPrice: num(v, "bagPrice") }];
  return {
    errors: {},
    results: [
      { label: "Seed needed (lb)", value: numberValue(kg / 0.45359237, 2), primary: true },
      { label: "Seed needed (kg)", value: numberValue(kg, 2), primary: true },
      { label: "Bags to buy", value: numberValue(bags, 0) },
      { label: "Seed left over (kg)", value: numberValue(Math.max(0, bags * bag - kg), 2) },
      ...areaResults("Lawn area", area),
      { label: "Estimated seed cost", value: money(purchaseTotal(purchases)) },
    ],
    table: shoppingList(purchases),
    schedules: [areaSummary(names, areas)],
  };
}

export function calculateSod(v: ParsedInputValues): CalculationResult {
  const system = systemOf(v);
  const { names, areas, area } = lawn(v);
  const roll = toSi(num(v, "rollCoverage"), "area", system);
  const pallet = toSi(num(v, "palletCoverage"), "area", system);
  if (!(roll > 0 && pallet > 0)) return invalid({ rollCoverage: "Roll and pallet coverage must be above zero." });
  const order = withWaste(area, num(v, "wastePct"));
  const rolls = packagesNeeded(order, roll);
  const pallets = packagesNeeded(order, pallet);
  const purchases: Purchase[] = [
    { item: "Sod pallets", quantity: pallets, unit: "pallet", unitPrice: num(v, "palletPrice") },
    { item: "Delivery", quantity: 1, unit: "trip", unitPrice: num(v, "delivery") },
  ];
  return {
    errors: {},
    results: [
      { label: "Rolls or slabs", value: numberValue(rolls, 0), primary: true },
      { label: "Full pallets", value: numberValue(pallets, 0), primary: true },
      { label: "Rolls on the last pallet if split", value: numberValue(rolls % Math.max(1, Math.round(pallet / roll)), 0) },
      ...areaResults("Lawn area", area),
      ...areaResults("Sod to order", order),
      { label: "Pallet cost with delivery", value: money(purchaseTotal(purchases)) },
    ],
    table: shoppingList(purchases),
    schedules: [areaSummary(names, areas)],
    note: "Sod is perishable. Schedule delivery for the day you can lay it.",
  };
}

export const waterResults = (liters: number) => [
  { label: "Water volume (US gal)", value: numberValue(liters / US_GALLON_LITERS, 0), primary: true },
  { label: "Water volume (L)", value: numberValue(liters, 0), primary: true },
  { label: "Water volume (m³)", value: numberValue(liters / 1000, 2) },
  { label: "Water volume (imperial gal)", value: numberValue(liters / IMPERIAL_GALLON_LITERS, 0) },
  { label: "Water weight (metric tonnes)", value: numberValue(liters / 1000, 2) },
];

function basin(v: ParsedInputValues) {
  const system = systemOf(v);
  const size = (key: string) => toSi(num(v, key), "length", system);
  if (v.shape === "round") return { surface: circleArea(size("diameter")), length: size("diameter"), width: size("diameter") };
  const [length, width] = [size("length"), size("width")];
  const surface = v.shape === "oval" ? ovalArea(length, width) : rectangleArea(length, width) * (v.shape === "irregular" ? num(v, "shapeFactor") : 1);
  return { surface, length, width };
}

export function calculatePoolVolume(v: ParsedInputValues): CalculationResult {
  const system = systemOf(v);
  const depth = (toSi(num(v, "shallow"), "length", system) + toSi(num(v, "deep"), "length", system)) / 2;
  const liters = basin(v).surface * depth * 1000;
  const flow = toSi(num(v, "fillRate"), "volume", system) * 1000;
  return {
    errors: {},
    results: [
      ...waterResults(liters),
      { label: "Surface area (ft²)", value: numberValue(basin(v).surface / SQUARE_FOOT_M2) },
      { label: "Average depth (m)", value: numberValue(depth, 2) },
      { label: "Hours to fill at your flow rate", value: numberValue(flow > 0 ? liters / flow / 60 : null, 1) },
      { label: "Cost to fill", value: money((liters / (system === "metric" ? 1000 : US_GALLON_LITERS * 1000)) * num(v, "waterPrice")) },
    ],
  };
}

export function calculatePondVolume(v: ParsedInputValues): CalculationResult {
  const system = systemOf(v);
  const avg = toSi(num(v, "averageDepth"), "length", system);
  const max = toSi(num(v, "maxDepth"), "length", system);
  if (avg > max + 1e-9) return invalid({ averageDepth: "Average depth cannot exceed maximum depth." });
  const overlap = toSi(num(v, "overlap"), "length", system);
  const { surface, length, width } = basin(v);
  const liters = surface * avg * 1000;
  const turnover = num(v, "turnoverHours");
  const liner = [length + 2 * max + 2 * overlap, width + 2 * max + 2 * overlap] as const;
  const inSystem = (meters: number) => Number((system === "metric" ? meters : meters / 0.3048).toFixed(2));
  const flow = turnover > 0 ? liters / turnover : null;
  return {
    errors: {},
    results: [
      ...waterResults(liters),
      { label: `Liner size (${system === "metric" ? "m" : "ft"})`, value: text(`${inSystem(liner[0])} × ${inSystem(liner[1])}`), primary: true },
      { label: "Liner area (m²)", value: numberValue(liner[0] * liner[1]) },
      { label: "Pump flow at pond height (US gal per hour)", value: numberValue(flow === null ? null : flow / US_GALLON_LITERS, 0) },
      { label: "Pump flow at pond height (L per hour)", value: numberValue(flow, 0) },
    ],
    note: "Liner size covers the deepest point plus the overlap on each side. Irregular outlines use your shape factor and are approximate.",
  };
}

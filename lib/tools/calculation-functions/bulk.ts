import { packagesNeeded, purchaseTotal, shoppingList, weightKg, withWaste, type Purchase } from "../construction/materials";
import { circleArea, reader, rectangleArea, shapeArea } from "../construction/geometry";
import { CUBIC_FOOT_M3, CUBIC_YARD_M3, SHORT_TON_KG, toSi } from "../units";
import type { CalculationResult, ParsedInputValues, ParsedRow, ResultTable } from "../types";
import { invalid, money, num, numberValue, rowsValue, text } from "./helpers";
import { areaResults, rowNames, systemOf } from "./surfaces";

export const volumeResults = (label: string, m3: number) => [
  { label: `${label} (yd³)`, value: numberValue(m3 / CUBIC_YARD_M3, 3), primary: true },
  { label: `${label} (m³)`, value: numberValue(m3, 3), primary: true },
  { label: `${label} (ft³)`, value: numberValue(m3 / CUBIC_FOOT_M3, 2) },
];

export const weightResults = (kg: number) => [
  { label: "Weight (metric tonnes)", value: numberValue(kg / 1000, 3) },
  { label: "Weight (US short tons)", value: numberValue(kg / SHORT_TON_KG, 3) },
  { label: "Weight (lb)", value: numberValue(kg / 0.45359237, 0) },
];

function volumeSummary(names: string[], volumes: number[]): ResultTable {
  return { caption: "Area summary", columns: ["Area", "yd³", "m³"], rows: volumes.map((m3, i) => ({ label: names[i]!, values: [numberValue(m3 / CUBIC_YARD_M3, 3), numberValue(m3, 3)] })) };
}

const volumeUnit = (v: ParsedInputValues) => (systemOf(v) === "metric" ? "m³" : "yd³");
const bulkPurchases = (v: ParsedInputValues, m3: number): Purchase[] => [
  { item: "Bulk material", quantity: systemOf(v) === "metric" ? m3 : m3 / CUBIC_YARD_M3, unit: volumeUnit(v), unitPrice: num(v, "bulkPrice") },
  { item: "Delivery", quantity: 1, unit: "trip", unitPrice: num(v, "delivery") },
];

/** Gravel, mulch and topsoil: areas × depth, with settling allowance, weight, bags and bulk cost. */
export function calculateBulkMaterial(v: ParsedInputValues): CalculationResult {
  const system = systemOf(v);
  const rows = rowsValue(v, "areas");
  const depth = toSi(num(v, "depth"), "small", system);
  const areas = rows.map((row) => shapeArea(row, system));
  const area = areas.reduce((a, b) => a + b, 0);
  const net = area * depth;
  const order = withWaste(net, num(v, "wastePct"));
  const bagSize = toSi(num(v, "bagSize"), "capacity", system);
  const bags = packagesNeeded(order, bagSize);
  const bulk = bulkPurchases(v, order);
  const bagCost = bags * num(v, "bagPrice");
  return {
    errors: {},
    results: [
      ...volumeResults("Order volume", order),
      { label: "Net volume before allowance (m³)", value: numberValue(net, 3) },
      { label: "Allowance added (m³)", value: numberValue(order - net, 3) },
      ...weightResults(weightKg(order, toSi(num(v, "density"), "density", system))),
      { label: "Bags needed", value: numberValue(bags, 0) },
      { label: "Cost if bought in bags", value: money(bagCost) },
      { label: "Cost if bought in bulk, delivered", value: money(purchaseTotal(bulk)) },
      ...areaResults("Covered area", area),
    ],
    table: shoppingList([{ item: "Option A: bags", quantity: bags, unit: "bag", unitPrice: num(v, "bagPrice") }, ...bulk.map((p) => ({ ...p, item: `Option B: ${p.item.toLowerCase()}` }))]),
    schedules: [volumeSummary(rowNames(rows, "Area"), areas.map((a) => a * depth))],
    note: "Bags and bulk are alternative ways to buy the same volume; do not add the two costs together.",
  };
}

export function calculateCompost(v: ParsedInputValues): CalculationResult {
  const share = v.method === "amend" ? num(v, "sharePct") / 100 : 1;
  const result = calculateBulkMaterial({ ...v, depth: num(v, "depth") * share });
  if (v.method !== "amend") return result;
  return { ...result, note: `Compost makes up ${num(v, "sharePct")}% of the worked soil depth. ${result.note}` };
}

function pourVolume(row: ParsedRow, v: ParsedInputValues): number {
  const m = reader(row, systemOf(v));
  const quantity = m("quantity");
  switch (row.shape) {
    case "round":
      return circleArea(m("diameter", "length")) * m("thickness", "small") * quantity;
    case "column":
      return circleArea(m("columnDiameter", "small")) * m("height", "length") * quantity;
    case "footing":
      return m("length", "length") * m("footingWidth", "small") * m("thickness", "small") * quantity;
    case "wall":
      return m("length", "length") * m("height", "length") * m("thickness", "small") * quantity;
    default:
      return rectangleArea(m("length", "length"), m("width", "length")) * m("thickness", "small") * quantity;
  }
}

export function calculateConcrete(v: ParsedInputValues): CalculationResult {
  const rows = rowsValue(v, "pours");
  const volumes = rows.map((row) => pourVolume(row, v));
  const net = volumes.reduce((a, b) => a + b, 0);
  const order = withWaste(net, num(v, "wastePct"));
  const bagYield = toSi(num(v, "bagYield"), "capacity", systemOf(v));
  if (!(bagYield > 0)) return invalid({ bagYield: "Enter the yield printed on the bag." });
  const bags = packagesNeeded(order, bagYield);
  const bulk = bulkPurchases(v, order);
  return {
    errors: {},
    results: [
      ...volumeResults("Concrete volume", order),
      { label: "Net volume before waste (m³)", value: numberValue(net, 3) },
      { label: "Waste allowance (m³)", value: numberValue(order - net, 3) },
      { label: "Premixed bags", value: numberValue(bags, 0) },
      { label: "Cost of bags", value: money(bags * num(v, "bagPrice")) },
      { label: "Ready-mix cost with delivery", value: money(purchaseTotal(bulk)) },
    ],
    table: shoppingList([{ item: "Option A: premixed bags", quantity: bags, unit: "bag", unitPrice: num(v, "bagPrice") }, ...bulk.map((p) => ({ ...p, item: p.item === "Delivery" ? "Option B: delivery" : "Option B: ready-mix" }))]),
    schedules: [volumeSummary(rows.map((row, i) => String(row.name || `Pour ${i + 1}`)), volumes)],
    note: "Bags and ready-mix are alternatives. This is a quantity estimate, not a structural design.",
  };
}

export function calculateAsphalt(v: ParsedInputValues): CalculationResult {
  const system = systemOf(v);
  const rows = rowsValue(v, "areas");
  const areas = rows.map((row) => shapeArea(row, system));
  const area = areas.reduce((a, b) => a + b, 0);
  const volume = area * toSi(num(v, "thickness"), "small", system);
  const net = weightKg(volume, toSi(num(v, "density"), "density", system));
  const kg = withWaste(net, num(v, "wastePct"));
  const orderUnits = kg / (system === "metric" ? 1000 : SHORT_TON_KG);
  const purchases: Purchase[] = [
    { item: "Asphalt mix", quantity: orderUnits, unit: system === "metric" ? "tonne" : "US ton", unitPrice: num(v, "tonPrice") },
    { item: "Delivery", quantity: 1, unit: "trip", unitPrice: num(v, "delivery") },
  ];
  return {
    errors: {},
    results: [
      { label: "Asphalt to order (US short tons)", value: numberValue(kg / SHORT_TON_KG, 2), primary: true },
      { label: "Asphalt to order (metric tonnes)", value: numberValue(kg / 1000, 2), primary: true },
      { label: "Waste allowance (tonnes)", value: numberValue((kg - net) / 1000, 3) },
      ...volumeResults("Compacted volume", volume).map((item) => ({ ...item, primary: false })),
      ...areaResults("Paved area", area),
      { label: "Material and delivery cost", value: money(purchaseTotal(purchases)) },
    ],
    table: shoppingList(purchases),
    schedules: [volumeSummary(rowNames(rows, "Area"), areas.map((a) => a * toSi(num(v, "thickness"), "small", system)))],
  };
}

export function calculateRaisedBedSoil(v: ParsedInputValues): CalculationResult {
  const system = systemOf(v);
  const beds = rowsValue(v, "areas");
  const volumes = beds.map((row) => shapeArea(row, system) * toSi(Number(row.depth), "small", system) * Number(row.quantity));
  const net = volumes.reduce((a, b) => a + b, 0);
  const shares = [["Topsoil", num(v, "topsoilPct")], ["Compost", num(v, "compostPct")], ["Aeration material", num(v, "aerationPct")]] as const;
  const totalShare = shares.reduce((t, [, pct]) => t + pct, 0);
  if (Math.abs(totalShare - 100) > 0.01) return invalid({ topsoilPct: `The soil mix adds up to ${totalShare}%. It must total 100%.` });
  const order = withWaste(net, num(v, "settlePct"));
  const bag = toSi(num(v, "bagSize"), "capacity", system);
  const purchases: Purchase[] = shares.filter(([, pct]) => pct > 0).map(([item, pct]) => ({ item, quantity: packagesNeeded((order * pct) / 100, bag), unit: "bag", unitPrice: num(v, "bagPrice") }));
  return {
    errors: {},
    results: [
      ...volumeResults("Fill volume", order),
      { label: "Fill volume (L)", value: numberValue(order * 1000, 0) },
      { label: "Settling allowance (m³)", value: numberValue(order - net, 3) },
      { label: "Total bags", value: numberValue(purchases.reduce((t, p) => t + p.quantity, 0), 0) },
      { label: "Estimated cost", value: money(purchaseTotal(purchases)) },
      { label: "Mix", value: text(shares.map(([name, pct]) => `${pct}% ${name.toLowerCase()}`).join(", ")) },
    ],
    table: shoppingList(purchases),
    schedules: [volumeSummary(rowNames(beds, "Bed"), volumes)],
  };
}

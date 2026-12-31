import { packagesNeeded, purchaseTotal, shoppingList, wholeUnits, withWaste, type Purchase } from "../construction/materials";
import { reader, rectangleArea, shapeArea } from "../construction/geometry";
import { CUBIC_YARD_M3, SQUARE_FOOT_M2, toSi } from "../units";
import type { CalculationResult, ParsedInputValues } from "../types";
import { invalid, money, num, numberValue, rowsValue, text } from "./helpers";
import { areaResults, areaSummary, rowNames, systemOf } from "./surfaces";

export function calculateFence(v: ParsedInputValues): CalculationResult {
  const system = systemOf(v);
  const runs = rowsValue(v, "runs");
  const spacing = toSi(num(v, "spacing"), "length", system);
  const gateWidth = toSi(num(v, "gateWidth"), "length", system);
  const pickets = v.style === "pickets";
  const picket = toSi(num(v, "picketWidth") + num(v, "picketGap"), "small", system);
  if (!(spacing > 0)) return invalid({ spacing: "Post spacing must be above zero." });
  if (pickets && !(picket > 0)) return invalid({ picketWidth: "Picket width must be above zero." });
  let length = 0, sections = 0, gates = 0, posts = 0, boards = 0;
  for (const row of runs) {
    const m = reader(row, system);
    const run = m("length", "length");
    const runGates = Math.round(m("gates"));
    const net = run - runGates * gateWidth;
    if (net < 0) return invalid({ runs: "The gates are wider than a fence run." });
    const n = wholeUnits(net / spacing);
    length += net;
    sections += n;
    gates += runGates;
    posts += (net > 1e-6 ? n + 1 : 0) + runGates;
    boards += pickets ? wholeUnits(net / picket) : 0;
  }
  if (v.layout === "connected") posts -= Math.max(0, runs.length - 1);
  if (v.layout === "loop") posts -= runs.length;
  const extra = num(v, "wastePct");
  const fill: Purchase[] = pickets
    ? [{ item: "Pickets", quantity: wholeUnits(withWaste(boards, extra)), unit: "picket", unitPrice: num(v, "picketPrice") }, { item: "Rails", quantity: wholeUnits(withWaste(sections * num(v, "rails"), extra)), unit: "rail", unitPrice: num(v, "railPrice") }]
    : [{ item: "Fence panels", quantity: sections, unit: "panel", unitPrice: num(v, "panelPrice") }];
  const purchases: Purchase[] = [
    { item: "Posts", quantity: posts, unit: "post", unitPrice: num(v, "postPrice") },
    ...fill,
    { item: "Gates", quantity: gates, unit: "gate", unitPrice: num(v, "gatePrice") },
    { item: "Post concrete", quantity: wholeUnits(posts * num(v, "bagsPerPost")), unit: "bag", unitPrice: num(v, "bagPrice") },
  ];
  return {
    errors: {},
    results: [
      { label: "Posts", value: numberValue(posts, 0), primary: true },
      { label: pickets ? "Pickets" : "Panels", value: numberValue(fill[0]!.quantity, 0), primary: true },
      { label: "Fence sections", value: numberValue(sections, 0) },
      { label: "Gates", value: numberValue(gates, 0) },
      { label: "Fenced length without gates (ft)", value: numberValue(length / 0.3048) },
      { label: "Fenced length without gates (m)", value: numberValue(length) },
      { label: "Estimated material cost", value: money(purchaseTotal(purchases)) },
    ],
    table: shoppingList(purchases),
  };
}

export function calculatePaver(v: ParsedInputValues): CalculationResult {
  const system = systemOf(v);
  const rows = rowsValue(v, "areas");
  const areas = rows.map((row) => shapeArea(row, system));
  const area = areas.reduce((a, b) => a + b, 0);
  const size = (key: string) => toSi(num(v, key), "small", system);
  const joint = size("joint");
  if (!(size("paverLength") > 0 && size("paverWidth") > 0)) return invalid({ paverLength: "Paver dimensions must be above zero." });
  const pavers = wholeUnits(withWaste(area / rectangleArea(size("paverLength") + joint, size("paverWidth") + joint), num(v, "wastePct")));
  const base = withWaste(area * size("baseDepth"), num(v, "compactionPct"));
  const sand = withWaste(area * size("sandDepth"), num(v, "wastePct"));
  const metric = system === "metric";
  const inUnits = (m3: number) => (metric ? m3 : m3 / CUBIC_YARD_M3);
  const unit = metric ? "m³" : "yd³";
  const purchases: Purchase[] = [
    { item: "Pavers", quantity: pavers, unit: "paver", unitPrice: num(v, "paverPrice") },
    { item: "Compacted base gravel", quantity: inUnits(base), unit, unitPrice: num(v, "basePrice") },
    { item: "Bedding sand", quantity: inUnits(sand), unit, unitPrice: num(v, "sandPrice") },
  ];
  return {
    errors: {},
    results: [
      { label: "Pavers to buy", value: numberValue(pavers, 0), primary: true },
      { label: "Base gravel (yd³)", value: numberValue(base / CUBIC_YARD_M3, 2), primary: true },
      { label: "Base gravel (m³)", value: numberValue(base, 2) },
      { label: "Bedding sand (yd³)", value: numberValue(sand / CUBIC_YARD_M3, 2) },
      { label: "Bedding sand (m³)", value: numberValue(sand, 2) },
      ...areaResults("Paved area", area),
      { label: "Estimated material cost", value: money(purchaseTotal(purchases)) },
    ],
    table: shoppingList(purchases),
    schedules: [areaSummary(rowNames(rows, "Area"), areas)],
  };
}

export function calculateRoofing(v: ParsedInputValues): CalculationResult {
  const system = systemOf(v);
  const sections = rowsValue(v, "areas");
  const overhang = toSi(num(v, "overhang"), "length", system);
  const degrees = v.pitchMode === "degrees";
  const factor = degrees ? 1 / Math.cos((num(v, "degrees") * Math.PI) / 180) : Math.sqrt(1 + (num(v, "rise") / 12) ** 2);
  const footprints = sections.map((row) => {
    const m = reader(row, system);
    return rectangleArea(m("length", "length") + 2 * overhang, m("width", "length") + 2 * overhang);
  });
  const roof = footprints.reduce((a, b) => a + b, 0) * factor;
  const coverage = toSi(num(v, "coverage"), "area", system);
  if (!(coverage > 0)) return invalid({ coverage: "Enter the coverage of one bundle or sheet." });
  const order = withWaste(roof, num(v, "wastePct"));
  const units = packagesNeeded(order, coverage);
  const roll = toSi(num(v, "underlayRoll"), "area", system);
  const purchases: Purchase[] = [
    { item: "Roofing bundles or sheets", quantity: units, unit: "unit", unitPrice: num(v, "unitPrice") },
    ...(roll > 0 ? [{ item: "Underlayment rolls", quantity: packagesNeeded(order, roll), unit: "roll", unitPrice: num(v, "underlayPrice") }] : []),
  ];
  return {
    errors: {},
    results: [
      { label: "Bundles or sheets", value: numberValue(units, 0), primary: true },
      { label: "Roofing squares with waste", value: numberValue(order / SQUARE_FOOT_M2 / 100, 2), primary: true },
      { label: "Pitch multiplier", value: numberValue(factor, 4) },
      ...areaResults("Sloped roof area", roof),
      { label: "Waste allowance (ft²)", value: numberValue((order - roof) / SQUARE_FOOT_M2) },
      { label: "Estimated material cost", value: money(purchaseTotal(purchases)) },
    ],
    table: shoppingList(purchases),
    note: "Material estimate only. It does not assess roof structure, safety or code compliance. Measure from the ground or plans unless you are trained for roof access.",
  };
}

export function calculateDeckBoards(v: ParsedInputValues): CalculationResult {
  const system = systemOf(v);
  const length = toSi(num(v, "deckLength"), "length", system);
  const width = toSi(num(v, "deckWidth"), "length", system);
  const board = toSi(num(v, "boardWidth"), "small", system);
  const gap = toSi(num(v, "gap"), "small", system);
  const stock = toSi(num(v, "boardLength"), "length", system);
  const spacing = toSi(num(v, "joistSpacing"), "small", system);
  if (!(board > 0 && stock > 0 && spacing > 0 && length > 0 && width > 0)) return invalid({ deckLength: "Deck, board and joist dimensions must be above zero." });
  const courses = wholeUnits((width + gap) / (board + gap));
  const perBoard = Math.floor(stock / length + 1e-6);
  const net = perBoard >= 1 ? Math.ceil(courses / perBoard) : wholeUnits((courses * length) / stock);
  const boards = wholeUnits(withWaste(net, num(v, "wastePct")));
  const joists = wholeUnits(length / spacing) + 1;
  const screws = courses * joists * Math.round(num(v, "screwsPerCrossing"));
  const purchases: Purchase[] = [
    { item: "Deck boards", quantity: boards, unit: "board", unitPrice: num(v, "boardPrice") },
    { item: "Screws or clips (boxes)", quantity: packagesNeeded(screws, num(v, "screwsPerBox")), unit: "box", unitPrice: num(v, "screwPrice") },
  ];
  return {
    errors: {},
    results: [
      { label: "Boards to buy", value: numberValue(boards, 0), primary: true },
      { label: "Screws or clips", value: numberValue(screws, 0), primary: true },
      { label: "Board rows", value: numberValue(courses, 0) },
      { label: "Joists under the boards", value: numberValue(joists, 0) },
      { label: "Board layout", value: text(perBoard >= 1 ? `${perBoard} row(s) cut from each board` : "Boards are joined end to end over joists") },
      ...areaResults("Deck area", length * width),
      { label: "Estimated material cost", value: money(purchaseTotal(purchases)) },
    ],
    table: shoppingList(purchases),
    note: "Surface boards and fasteners only. Joists, beams, posts, footings and guards need a design that meets local code.",
  };
}

import { packagesNeeded, purchaseTotal, shoppingList, wholeUnits, withWaste, type Purchase } from "../construction/materials";
import { reader, rectangleArea, roomSurface, shapeArea } from "../construction/geometry";
import { toSi } from "../units";
import type { CalculationResult, ParsedInputValues } from "../types";
import { invalid, money, num, numberValue, rowsValue, text } from "./helpers";
import { areaResults, areaSummary, rowNames, systemOf } from "./surfaces";

export function calculateDrywall(v: ParsedInputValues): CalculationResult {
  const system = systemOf(v);
  const rows = rowsValue(v, "rooms");
  const rooms = rows.map((row) => roomSurface(row, system, toSi(num(v, "doorArea"), "area", system), toSi(num(v, "windowArea"), "area", system)));
  const area = rooms.reduce((t, r) => t + r.total, 0);
  const sheet = rectangleArea(toSi(num(v, "sheetWidth"), "length", system), toSi(num(v, "sheetLength"), "length", system));
  if (!(sheet > 0)) return invalid({ sheetWidth: "Sheet size must be above zero." });
  const sheets = packagesNeeded(withWaste(area, num(v, "wastePct")), sheet);
  const screws = wholeUnits(sheets * num(v, "screwsPerSheet"));
  const compound = sheets * toSi(num(v, "compoundPerSheet"), "volume", system);
  const tape = sheets * toSi(num(v, "tapePerSheet"), "length", system);
  const buckets = packagesNeeded(compound, toSi(num(v, "bucketSize"), "volume", system));
  const tapeRolls = packagesNeeded(tape, toSi(num(v, "tapeRoll"), "length", system));
  const purchases: Purchase[] = [
    { item: "Drywall sheets", quantity: sheets, unit: "sheet", unitPrice: num(v, "sheetPrice") },
    { item: "Screws (boxes)", quantity: packagesNeeded(screws, num(v, "screwsPerBox")), unit: "box", unitPrice: num(v, "screwPrice") },
    { item: "Joint compound", quantity: buckets, unit: "pail", unitPrice: num(v, "compoundPrice") },
    { item: "Joint tape", quantity: tapeRolls, unit: "roll", unitPrice: num(v, "tapePrice") },
  ];
  return {
    errors: {},
    results: [
      { label: "Drywall sheets", value: numberValue(sheets, 0), primary: true },
      { label: "Screws", value: numberValue(screws, 0), primary: true },
      { label: "Joint compound pails", value: numberValue(buckets, 0) },
      { label: "Tape rolls", value: numberValue(tapeRolls, 0) },
      ...areaResults("Board area", area),
      ...areaResults("Openings deducted", rooms.reduce((t, r) => t + r.openings, 0)),
      { label: "Estimated material cost", value: money(purchaseTotal(purchases)) },
    ],
    table: shoppingList(purchases),
    schedules: [areaSummary(rowNames(rows, "Room"), rooms.map((r) => r.total))],
  };
}

export function calculateWallpaper(v: ParsedInputValues): CalculationResult {
  const system = systemOf(v);
  const walls = rowsValue(v, "walls");
  const rollWidth = toSi(num(v, "rollWidth"), "small", system);
  const rollLength = toSi(num(v, "rollLength"), "length", system);
  const repeat = toSi(num(v, "repeat"), "small", system);
  const trim = toSi(num(v, "trim"), "small", system);
  if (!(rollWidth > 0 && rollLength > 0)) return invalid({ rollWidth: "Roll width and length must be above zero." });
  let strips = 0;
  let rolls = 0;
  const detail = walls.map((row, i) => {
    const m = reader(row, system);
    const needed = m("height", "length") + trim;
    const strip = repeat > 0 ? wholeUnits(needed / repeat) * repeat : needed;
    const perRoll = Math.floor(rollLength / strip + 1e-6);
    const count = wholeUnits(m("width", "length") / rollWidth);
    strips += count;
    rolls += perRoll > 0 ? count / perRoll : Infinity;
    return { label: String(row.name || `Wall ${i + 1}`), values: [numberValue(count, 0), numberValue(strip, 2), numberValue(perRoll, 0)] };
  });
  if (!Number.isFinite(rolls)) return invalid({ rollLength: "One strip is longer than the roll." });
  const total = wholeUnits(rolls) + Math.round(num(v, "spare"));
  const purchases: Purchase[] = [{ item: "Wallpaper rolls", quantity: total, unit: "roll", unitPrice: num(v, "rollPrice") }];
  return {
    errors: {},
    results: [
      { label: "Rolls to buy", value: numberValue(total, 0), primary: true },
      { label: "Strips (drops) to hang", value: numberValue(strips, 0), primary: true },
      { label: "Spare rolls included", value: numberValue(Math.round(num(v, "spare")), 0) },
      { label: "Pattern handling", value: text(repeat > 0 ? "Each drop rounded up to a full repeat" : "Plain or random match") },
      { label: "Estimated roll cost", value: money(purchaseTotal(purchases)) },
    ],
    table: shoppingList(purchases),
    schedules: [{ caption: "Strips by wall", columns: ["Wall", "Strips", "Cut length (m)", "Strips per roll"], rows: detail }],
    note: "Doors and windows are not deducted, because offcuts around openings are often unusable with a patterned paper.",
  };
}

export function calculateInsulation(v: ParsedInputValues): CalculationResult {
  const system = systemOf(v);
  const rows = rowsValue(v, "areas");
  const areas = rows.map((row) => shapeArea(row, system));
  const gross = areas.reduce((a, b) => a + b, 0);
  const net = gross * (1 - num(v, "framingPct") / 100);
  const coverage = toSi(num(v, "coverage"), "area", system);
  if (!(coverage > 0)) return invalid({ coverage: "Enter the coverage printed on the package." });
  const packages = packagesNeeded(withWaste(net * num(v, "layers"), num(v, "wastePct")), coverage);
  const perInch = num(v, "rPerInch");
  const depthM = perInch > 0 ? toSi((num(v, "targetR") / perInch) * 2.54, "small", "metric") : null;
  const purchases: Purchase[] = [{ item: "Insulation packages", quantity: packages, unit: "package", unitPrice: num(v, "packagePrice") }];
  return {
    errors: {},
    results: [
      { label: "Packages or bags to buy", value: numberValue(packages, 0), primary: true },
      { label: "Approximate depth for target R (in)", value: numberValue(depthM === null ? null : depthM / 0.0254, 2), primary: true },
      { label: "Approximate depth for target R (cm)", value: numberValue(depthM === null ? null : depthM * 100, 1) },
      { label: "Metric equivalent of target (RSI)", value: numberValue(num(v, "targetR") * 0.1761, 2) },
      ...areaResults("Area to insulate", net),
      ...areaResults("Framing excluded", gross - net),
      { label: "Estimated material cost", value: money(purchaseTotal(purchases)) },
    ],
    table: shoppingList(purchases),
    schedules: [areaSummary(rowNames(rows, "Area"), areas)],
    note: "For loose fill, use the coverage per bag listed for your target R-value and install to the minimum depth on that chart.",
  };
}

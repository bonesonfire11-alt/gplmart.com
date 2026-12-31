import { describe, expect, it } from "vitest";
import { bestCans } from "./calculation-functions/surfaces";
import { runCalculator } from "./calculations";
import { packagesNeeded, withWaste } from "./construction/materials";
import { convertSystem, parseRows } from "./input-engine";
import { calculators, getCalculatorById } from "./registry";
import type { CalculationResult, CalculatorDefinition, CalculatorId } from "./types";

function run(id: CalculatorId, overrides: Record<string, string> = {}): CalculationResult {
  const tool = getCalculatorById(id);
  return runCalculator(tool, { ...tool.exampleValues, ...overrides });
}
const get = (result: CalculationResult, label: string) => result.results.find((item) => item.label === label)?.value.value;
const list = (items: Record<string, string>[]) => JSON.stringify(items);
const projects = calculators.filter((tool) => tool.inputs.some((input) => input.id === "system"));

const toMetric = (tool: CalculatorDefinition) => convertSystem(tool, tool.exampleValues, "metric");

describe("construction helpers", () => {
  it("rounds packages up without floating-point noise", () => {
    expect(packagesNeeded(0, 5)).toBe(0);
    expect(packagesNeeded(10.0000000001, 5)).toBe(2);
    expect(packagesNeeded(10.01, 5)).toBe(3);
    expect(withWaste(100, 10)).toBeCloseTo(110);
  });
  it("picks the cheapest can combination", () => {
    const sizes = [{ size: 18.927, price: 180 }, { size: 3.785, price: 45 }, { size: 0.946, price: 18 }];
    expect(bestCans(7.18, sizes)).toEqual([0, 2, 0]);
    expect(bestCans(17, sizes)).toEqual([1, 0, 0]);
    expect(bestCans(0, sizes)).toEqual([0, 0, 0]);
  });
});

describe("published construction examples", () => {
  it.each<[CalculatorId, string, number]>([
    ["concrete", "Premixed bags", 62], ["paint", "Paint needed (US gal)", 1.9], ["tile", "Boxes to buy", 11], ["flooring", "Boxes to buy", 9],
    ["gravel", "Order volume (yd³)", 2.716], ["mulch", "Bags needed", 14], ["drywall", "Drywall sheets", 17], ["fence", "Posts", 14],
    ["square-footage", "Total area (ft²)", 280], ["paver", "Pavers to buy", 542], ["roofing", "Bundles or sheets", 50], ["deck-board", "Boards to buy", 29],
    ["wallpaper", "Rolls to buy", 6], ["brick", "Units to buy", 1001], ["concrete-block", "Units to buy", 165], ["mortar", "Mortar bags", 14],
    ["insulation", "Packages or bags to buy", 11], ["asphalt", "Asphalt to order (US short tons)", 9.135], ["topsoil", "Order volume (yd³)", 5.679],
    ["raised-bed-soil", "Total bags", 49], ["lawn-seed", "Bags to buy", 2], ["sod", "Full pallets", 3], ["pool-volume", "Water volume (US gal)", 19150],
    ["pond-volume", "Water volume (US gal)", 897.7], ["compost", "Bags needed", 35],
  ])("%s %s", (id, label, expected) => {
    expect(get(run(id), label)).toBeCloseTo(expected, expected > 1000 ? -1 : expected % 1 ? 1 : 0);
  });

  it("covers all 25 estimators", () => {
    expect(projects).toHaveLength(25);
  });
});

describe("metric and imperial consistency", () => {
  it.each(projects.map((tool) => [tool.id, tool] as const))("%s gives the same quantities in both systems", (_, tool) => {
    const imperial = runCalculator(tool, tool.exampleValues);
    const converted = toMetric(tool);
    expect(converted.system).toBe("metric");
    const metric = runCalculator(tool, converted);
    expect(metric.errors).toEqual({});
    for (const item of imperial.results.filter((r) => r.primary && typeof r.value.value === "number")) {
      const other = Number(get(metric, item.label));
      expect(Math.abs(other - Number(item.value.value)), item.label).toBeLessThanOrEqual(Math.max(1, Number(item.value.value) * 0.001));
    }
  });
});

describe("edge cases", () => {
  it.each(projects.map((tool) => [tool.id, tool] as const))("%s rejects negative values and survives zero, tiny and huge measurements", (_, tool) => {
    const rows = tool.inputs.find((input) => input.type === "rows")!;
    const source = rows ? parseRows(tool.exampleValues[rows.id] ?? rows.defaultValue) : [];
    for (const size of ["-1", "0", "0.000001", "100000"]) {
      const overrides = rows
        ? { [rows.id]: list(source.map((row) => ({ ...row, ...Object.fromEntries(Object.keys(row).filter((k) => ["length", "width", "diameter"].includes(k)).map((k) => [k, size])) }))) }
        : Object.fromEntries(tool.inputs.filter((input) => ["length", "width", "diameter", "deckLength", "deckWidth"].includes(input.id)).map((input) => [input.id, size]));
      const result = runCalculator(tool, { ...tool.exampleValues, ...overrides });
      if (size === "-1") expect(Object.keys(result.errors).length, tool.id).toBeGreaterThan(0);
      expect(JSON.stringify(result), `${tool.id} ${size}`).not.toMatch(/NaN|Infinity/);
    }
  });

  it("aggregates multiple areas and pours", () => {
    const one = Number(get(run("concrete"), "Concrete volume (ft³)"));
    const pour = { shape: "slab", length: "10", width: "10", thickness: "4", quantity: "1" };
    expect(get(run("concrete", { pours: list([pour, pour]) }), "Concrete volume (ft³)")).toBeCloseTo(one * 2);
    expect(get(run("concrete", { pours: list([{ shape: "column", columnDiameter: "12", height: "4", quantity: "3" }]), wastePct: "0" }), "Concrete volume (ft³)")).toBeCloseTo(3 * Math.PI, 2);
    expect(get(run("square-footage", { areas: list([{ shape: "rectangle", length: "10", width: "10", operation: "add" }, { shape: "circle", diameter: "2", operation: "subtract" }]) }), "Total area (ft²)")).toBeCloseTo(100 - Math.PI, 2);
    expect(run("square-footage", { areas: list([{ shape: "rectangle", length: "1", width: "1", operation: "subtract" }]) }).errors.areas).toBeTruthy();
  });

  it("applies density and waste", () => {
    expect(get(run("gravel"), "Weight (US short tons)")).toBeCloseTo(3.813, 2);
    expect(get(run("gravel", { wastePct: "0" }), "Order volume (ft³)")).toBeCloseTo(66.667, 2);
    expect(get(run("compost", { method: "amend", depth: "8", sharePct: "25" }), "Order volume (ft³)")).toBeCloseTo(35, 2);
  });

  it("handles task-specific branches", () => {
    expect(get(run("fence", { layout: "loop" }), "Posts")).toBe(13);
    expect(run("fence", { gateWidth: "200" }).errors.runs).toBeTruthy();
    expect(Number(get(run("fence", { style: "pickets" }), "Pickets"))).toBeGreaterThan(200);
    expect(run("raised-bed-soil", { topsoilPct: "50" }).errors.topsoilPct).toMatch(/100%/);
    expect(get(run("roofing", { pitchMode: "degrees", degrees: "0" }), "Pitch multiplier")).toBe(1);
    expect(run("wallpaper", { rollLength: "5" }).errors.rollLength).toBeTruthy();
    expect(run("concrete-block", { openings: list([{ width: "30", height: "30", quantity: "1" }]) }).errors.openings).toBeTruthy();
    expect(Number(get(run("mortar", { bedding: "shell", shellWidth: "1" }), "Wet mortar (ft³)"))).toBeLessThan(9.22);
    expect(run("pond-volume", { averageDepth: "5" }).errors.averageDepth).toBeTruthy();
    expect(get(run("pool-volume", { shape: "round" }), "Water volume (US gal)")).toBeCloseTo(9518, -1);
    expect(get(run("lawn-seed", { job: "overseed" }), "Seed needed (lb)")).toBeCloseTo(6.3, 2);
  });
});

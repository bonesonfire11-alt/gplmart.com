import type { CalculationResult, ParsedInputValues } from "../types";
import { formulaNumber, invalid, money, num, numberValue, percent, rowsValue, text } from "./helpers";

export function calculateTip(v: ParsedInputValues): CalculationResult {
  const bill = num(v, "bill");
  const tax = num(v, "tax");
  const people = Math.round(num(v, "people"));
  if (people < 1) return invalid({ people: "Enter at least one person." });
  const base = v.basis === "post" ? bill + tax : bill;
  // Work in whole cents so the shares always add up to the total.
  let total = Math.round((bill + tax + (base * num(v, "tipPct")) / 100) * 100);
  if (v.rounding === "person") total = Math.ceil(total / people / 100) * 100 * people;
  if (v.rounding === "total") total = Math.ceil(total / 100) * 100;
  const tip = total - Math.round((bill + tax) * 100);
  const low = Math.floor(total / people);
  const extra = total - low * people;
  return {
    errors: {},
    results: [
      { label: "Each person pays", value: money((extra ? low + 1 : low) / 100), primary: true, help: extra ? `${extra} of ${people} pay this; the other ${people - extra} pay one cent less.` : undefined },
      { label: "Total with tip", value: money(total / 100), primary: true },
      { label: "Tip amount", value: money(tip / 100) },
      { label: "Effective tip on the chosen base", value: percent(base > 0 ? tip / base : null) },
    ],
    table: { caption: "Other tip rates (before rounding)", columns: ["Tip rate", "Tip", "Total", "Per person"], rows: [15, 18, 20, 25].map((r) => {
      const t = (base * r) / 100;
      return { label: `${r}%`, values: [money(t), money(bill + tax + t), money((bill + tax + t) / people)] };
    }) },
  };
}

export function gcd(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}

/** Lowest whole-number form of a ratio of positive decimals (up to six decimal places). */
export function simplifyRatio(a: number, b: number): [number, number] | null {
  let scale = 1;
  while (scale < 1e6 && (Math.abs(a * scale - Math.round(a * scale)) > 1e-9 || Math.abs(b * scale - Math.round(b * scale)) > 1e-9)) scale *= 10;
  const x = Math.round(a * scale);
  const y = Math.round(b * scale);
  if (!x || !y || !Number.isSafeInteger(x) || !Number.isSafeInteger(y)) return null;
  const divisor = gcd(x, y);
  return [x / divisor, y / divisor];
}

export function calculateRatio(v: ParsedInputValues): CalculationResult {
  const a = num(v, "a");
  const b = num(v, "b");
  if (!(a > 0 && b > 0)) return invalid({ [a > 0 ? "b" : "a"]: "Ratio terms must be above zero." });
  const simple = simplifyRatio(a, b);
  const results = [
    { label: "Simplest form", value: text(simple ? `${simple[0]} : ${simple[1]}` : "Terms are too small or large to reduce"), primary: true },
    { label: "Decimal (A ÷ B)", value: numberValue(a / b, 6) },
    { label: "A as share of A + B", value: percent((a / (a + b)) * 100) },
    { label: "B as share of A + B", value: percent((b / (a + b)) * 100) },
  ];
  if (v.mode === "solve") results.unshift({ label: "Missing value D", value: numberValue((num(v, "c") * b) / a, 6), primary: true });
  if (v.mode === "split") {
    const total = num(v, "total");
    results.unshift({ label: "Part A", value: numberValue((total * a) / (a + b), 4), primary: true }, { label: "Part B", value: numberValue((total * b) / (a + b), 4), primary: true });
  }
  return { errors: {}, results, note: v.mode === "solve" ? `Solves ${formulaNumber(a)} : ${formulaNumber(b)} = ${formulaNumber(num(v, "c"))} : D.` : undefined };
}

const units: Record<string, { kind: "weight" | "volume" | "count"; base: number }> = {
  g: { kind: "weight", base: 1 }, kg: { kind: "weight", base: 1000 }, oz: { kind: "weight", base: 28.349523125 }, lb: { kind: "weight", base: 453.59237 },
  ml: { kind: "volume", base: 1 }, l: { kind: "volume", base: 1000 }, floz: { kind: "volume", base: 29.5735295625 }, gal: { kind: "volume", base: 3785.411784 },
  item: { kind: "count", base: 1 },
};
const reference = { weight: { amount: 100, label: "per 100 g" }, volume: { amount: 100, label: "per 100 ml" }, count: { amount: 1, label: "per item" } };

export function calculateUnitPrice(v: ParsedInputValues): CalculationResult {
  const items = rowsValue(v, "items").map((row, index) => {
    const unit = units[String(row.unit)]!;
    return { name: String(row.name || `Item ${index + 1}`), price: Number(row.price), kind: unit.kind, quantity: Number(row.quantity) * Number(row.packs) * unit.base };
  });
  if (items.some((item) => !(item.quantity > 0))) return invalid({ items: "Every item needs a size and pack count above zero." });
  if (new Set(items.map((item) => item.kind)).size > 1) return invalid({ items: "Compare weight with weight, volume with volume, or count with count." });
  const ref = reference[items[0]!.kind];
  const priced = items.map((item) => ({ ...item, unit: (item.price / item.quantity) * ref.amount })).sort((a, b) => a.unit - b.unit);
  const best = priced[0]!;
  const worst = priced.at(-1)!;
  return {
    errors: {},
    results: [
      { label: "Best value", value: text(best.name), primary: true },
      { label: `Best price ${ref.label}`, value: money(best.unit, 4), primary: true },
      { label: "Cheaper than the costliest by", value: percent(worst.unit > 0 ? ((worst.unit - best.unit) / worst.unit) * 100 : 0) },
    ],
    table: { caption: "Ranked by unit price", columns: ["Item", "Shelf price", `Price ${ref.label}`, "More than best"], rows: priced.map((item) => ({ label: item.name, values: [money(item.price), money(item.unit, 4), percent(best.unit > 0 ? (item.unit / best.unit - 1) * 100 : null)] })) },
  };
}

export function letterGrade(score: number): string {
  return score >= 93 ? "A" : score >= 90 ? "A-" : score >= 87 ? "B+" : score >= 83 ? "B" : score >= 80 ? "B-" : score >= 77 ? "C+" : score >= 73 ? "C" : score >= 70 ? "C-" : score >= 67 ? "D+" : score >= 60 ? "D" : "F";
}

export function calculateGrade(v: ParsedInputValues): CalculationResult {
  const rows = rowsValue(v, "scores").map((row, index) => ({ name: String(row.name || `Category ${index + 1}`), score: Number(row.score), weight: Number(row.weight) }));
  const done = rows.reduce((sum, r) => sum + r.weight, 0);
  if (!(done > 0)) return invalid({ scores: "Give at least one score a weight above zero." });
  if (done > 100.0001) return invalid({ scores: "Category weights add up to more than 100%." });
  const points = rows.reduce((sum, r) => sum + (r.score * r.weight) / 100, 0);
  const current = (points / done) * 100;
  const remaining = 100 - done;
  const target = num(v, "target");
  const needed = remaining > 0.0001 ? ((target - points) / remaining) * 100 : null;
  return {
    errors: {},
    results: [
      { label: "Current weighted grade", value: percent(current), primary: true },
      { label: "Needed on remaining work", value: needed === null ? text("All weight is graded") : percent(Math.max(0, needed)), primary: true },
      { label: "Letter grade so far", value: text(letterGrade(current)) },
      { label: "Weight still open", value: percent(remaining) },
      { label: "Highest possible without extra credit", value: percent(points + remaining) },
    ],
    table: { caption: "What different targets require", columns: ["Course target", "Needed on remaining"], rows: remaining > 0.0001 ? [60, 70, 80, 90].map((t) => ({ label: `${t}%`, values: [percent(Math.max(0, ((t - points) / remaining) * 100))] })) : [] },
    note: needed !== null && needed > 100 ? "This target needs more than 100% on the remaining work." : "Letter grades use a common US scale; your syllabus may differ.",
  };
}

const gradePoints: Record<string, number> = { A: 4, "A-": 3.7, "B+": 3.3, B: 3, "B-": 2.7, "C+": 2.3, C: 2, "C-": 1.7, "D+": 1.3, D: 1, F: 0 };

export function calculateGpa(v: ParsedInputValues): CalculationResult {
  const courses = rowsValue(v, "courses").map((row, index) => {
    const points = gradePoints[String(row.grade)]!;
    const bonus = points === 0 ? 0 : row.level === "ap" ? num(v, "apBonus") : row.level === "honors" ? num(v, "honorsBonus") : 0;
    return { name: String(row.name || `Course ${index + 1}`), credits: Number(row.credits), points, weighted: points + bonus };
  });
  const credits = courses.reduce((sum, c) => sum + c.credits, 0);
  if (!(credits > 0)) return invalid({ courses: "Enter credits above zero." });
  const quality = courses.reduce((sum, c) => sum + c.points * c.credits, 0);
  const weighted = courses.reduce((sum, c) => sum + c.weighted * c.credits, 0);
  const priorCredits = typeof v.priorCredits === "number" ? v.priorCredits : 0;
  const priorGpa = typeof v.priorGpa === "number" ? v.priorGpa : 0;
  return {
    errors: {},
    results: [
      { label: "Term GPA (unweighted)", value: numberValue(quality / credits, 3), primary: true },
      { label: "Term GPA (weighted)", value: numberValue(weighted / credits, 3), primary: true },
      { label: "Cumulative GPA (unweighted)", value: numberValue((quality + priorGpa * priorCredits) / (credits + priorCredits), 3) },
      { label: "Term credits", value: numberValue(credits, 2) },
      { label: "Quality points", value: numberValue(quality, 2) },
    ],
    table: { caption: "Course detail", columns: ["Course", "Credits", "Grade points", "Weighted points"], rows: courses.map((c) => ({ label: c.name, values: [numberValue(c.credits), numberValue(c.points), numberValue(c.weighted)] })) },
  };
}

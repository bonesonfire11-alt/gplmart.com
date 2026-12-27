import type { CalculationResult, ParsedInputValues, ResultValue } from "../types";

export function value(kind: ResultValue["kind"], input: number | string | null, precision?: number): ResultValue {
  if (typeof input === "number" && (!Number.isFinite(input) || Number.isNaN(input))) return { kind, value: null, precision };
  return { kind, value: input === 0 ? 0 : input, precision };
}

export const money = (input: number | null, precision = 2) => value("currency", input, precision);
export const percent = (input: number | null, precision = 2) => value("percent", input, precision);
export const ratio = (input: number | null, precision = 2) => value("ratio", input, precision);
export const numberValue = (input: number | null, precision = 2) => value("number", input, precision);
export const text = (input: string) => value("text", input);

export function formulaNumber(input: number): string {
  if (!Number.isFinite(input)) return "Not applicable";
  const normalized = Object.is(input, -0) || Math.abs(input) < 1e-12 ? 0 : Number(input.toPrecision(12));
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 10 }).format(normalized);
}

export function invalid(errors: Record<string, string>): CalculationResult {
  return { errors, results: [] };
}

export function num(values: ParsedInputValues, key: string): number {
  const input = values[key];
  return typeof input === "number" ? input : Number.NaN;
}

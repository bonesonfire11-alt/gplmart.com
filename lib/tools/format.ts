import type { ResultValue } from "./types";

function cleanNumber(input: number): number {
  return Object.is(input, -0) || Math.abs(input) < 1e-12 ? 0 : input;
}

export function formatPlainNumber(input: number, precision = 2): string {
  const maximumFractionDigits = Math.max(0, Math.min(8, precision));
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits,
  }).format(cleanNumber(input));
}

export function formatResultValue(result: ResultValue, currency = "USD"): string {
  if (result.value === null || result.value === undefined) return "Not applicable";
  if (result.kind === "text") return String(result.value);
  const numeric = Number(result.value);
  if (!Number.isFinite(numeric)) return "Not applicable";
  const precision = result.precision ?? 2;

  if (result.kind === "currency") {
    try {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency,
        minimumFractionDigits: Math.min(precision, 2),
        maximumFractionDigits: Math.max(2, Math.min(4, precision)),
      }).format(cleanNumber(numeric));
    } catch {
      return formatPlainNumber(numeric, precision);
    }
  }
  if (result.kind === "percent") return `${formatPlainNumber(numeric, precision)}%`;
  if (result.kind === "ratio") {
    const digits = Math.max(0, Math.min(4, precision));
    return `${new Intl.NumberFormat("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(cleanNumber(numeric))}x`;
  }
  return formatPlainNumber(numeric, precision);
}

/** Quotes a CSV field and stops spreadsheet apps from treating typed labels as formulas. */
export function csvCell(value: string): string {
  const safe = /^[=+@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

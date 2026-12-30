import { convertSystemValue, systemUnits } from "./units";
import type { CalculatorInput, CalculatorRuntimeDefinition, MeasurementSystem, ParsedInputValues, ParsedRow, RawInputValues, RowsInput, ScalarInput } from "./types";

function isVisible(input: CalculatorInput, raw: RawInputValues, allInputs: CalculatorInput[]): boolean {
  if (!input.visibleWhen) return true;
  const controlling = allInputs.find((candidate) => candidate.id === input.visibleWhen?.inputId);
  const actual = raw[input.visibleWhen.inputId] ?? controlling?.defaultValue ?? "";
  const expected = Array.isArray(input.visibleWhen.equals) ? input.visibleWhen.equals : [input.visibleWhen.equals];
  return expected.includes(actual);
}

export function visibleCalculatorInputs(definition: CalculatorRuntimeDefinition, raw: RawInputValues): CalculatorInput[] {
  return definition.inputs.filter((input) => isVisible(input, raw, definition.inputs));
}

/** Row columns may depend on another column of the same row or on a top-level input. */
export function visibleColumns(rows: RowsInput, record: RawInputValues, raw: RawInputValues, allInputs: CalculatorInput[]): ScalarInput[] {
  const scope = [...allInputs, ...rows.columns];
  return rows.columns.filter((column) => isVisible(column, { ...raw, ...record }, scope));
}

export function measurementSystem(raw: RawInputValues, inputs: CalculatorInput[]): MeasurementSystem {
  return (raw.system ?? inputs.find((input) => input.id === "system")?.defaultValue) === "metric" ? "metric" : "imperial";
}

export function inputLabel(input: ScalarInput, system: MeasurementSystem): string {
  return input.type === "number" && input.unit ? input.label.replace("{u}", systemUnits[input.unit][system].label) : input.label;
}

export function parseRows(raw: string): RawInputValues[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.every((row) => row && typeof row === "object") ? (parsed as RawInputValues[]) : [];
  } catch {
    return [];
  }
}

function parseDateValue(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function parseScalar(input: ScalarInput, raw: string, label: string): { value?: number | string; error?: string } {
  if (!raw) return input.required === false ? {} : { error: `${label} is required.` };

  if (input.type === "number" || input.type === "slider") {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return { error: `${label} must be a valid number.` };
    if (input.min !== undefined && parsed < input.min) return { error: `${label} must be at least ${input.min}.` };
    if (input.max !== undefined && parsed > input.max) return { error: `${label} must be no more than ${input.max}.` };
    return { value: parsed };
  }
  if (input.type === "select") {
    return input.options.some((option) => option.value === raw) ? { value: raw } : { error: `Choose a valid ${label.toLowerCase()}.` };
  }
  if (input.type === "time") return /^([01]\d|2[0-3]):[0-5]\d$/.test(raw) ? { value: raw } : { error: `${label} must be a valid time.` };
  if (input.type === "text") return { value: raw.slice(0, 60) };

  if (!parseDateValue(raw)) return { error: `${label} must be a valid date.` };
  if (input.min && raw < input.min) return { error: `${label} must be on or after ${input.min}.` };
  if (input.max && raw > input.max) return { error: `${label} must be on or before ${input.max}.` };
  return { value: raw };
}

export function parseCalculatorInputs(
  definition: CalculatorRuntimeDefinition,
  raw: RawInputValues,
): { values: ParsedInputValues; errors: Record<string, string> } {
  const values: ParsedInputValues = {};
  const errors: Record<string, string> = {};
  const system = measurementSystem(raw, definition.inputs);

  for (const input of visibleCalculatorInputs(definition, raw)) {
    const rawValue = (raw[input.id] ?? input.defaultValue).trim();

    if (input.type === "rows") {
      const records = parseRows(rawValue);
      const min = input.minRows ?? 1;
      if (records.length < min) errors[input.id] = `Add at least ${min} ${input.rowLabel.toLowerCase()}${min === 1 ? "" : "s"}.`;
      if (records.length > (input.maxRows ?? 20)) errors[input.id] = `Use no more than ${input.maxRows ?? 20} rows.`;
      values[input.id] = records.map((record, index) => {
        const row: ParsedRow = {};
        for (const column of visibleColumns(input, record, raw, definition.inputs)) {
          const parsed = parseScalar(column, String(record[column.id] ?? "").trim(), inputLabel(column, system));
          if (parsed.error) {
            errors[`${input.id}.${index}.${column.id}`] = parsed.error;
            errors[input.id] ??= `${input.rowLabel} ${index + 1}: ${parsed.error}`;
          }
          row[column.id] = parsed.value;
        }
        return row;
      });
      continue;
    }

    const parsed = parseScalar(input, rawValue, inputLabel(input, system));
    if (parsed.error) errors[input.id] = parsed.error;
    else values[input.id] = parsed.value;
  }

  return { values, errors };
}

/** Switches the measurement system and converts every entered value that has a unit. */
export function convertSystem(definition: CalculatorRuntimeDefinition, current: RawInputValues, to: MeasurementSystem): RawInputValues {
  const from = measurementSystem(current, definition.inputs);
  const next: RawInputValues = { ...current };
  const convert = (input: ScalarInput, raw: string) => (input.type === "number" && input.unit ? convertSystemValue(raw, input.unit, from, to) : raw);
  for (const input of definition.inputs) {
    if (input.type === "rows") {
      next[input.id] = JSON.stringify(parseRows(current[input.id] ?? input.defaultValue).map((row) => ({ ...row, ...Object.fromEntries(input.columns.filter((column) => column.id in row).map((column) => [column.id, convert(column, row[column.id] ?? "")])) })));
    } else next[input.id] = convert(input, current[input.id] ?? input.defaultValue);
  }
  next.system = to;
  return next;
}

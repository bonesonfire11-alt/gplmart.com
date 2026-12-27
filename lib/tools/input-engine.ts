import type { CalculatorInput, CalculatorRuntimeDefinition, ParsedInputValues, RawInputValues } from "./types";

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

function parseDateValue(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function parseCalculatorInputs(
  definition: CalculatorRuntimeDefinition,
  raw: RawInputValues,
): { values: ParsedInputValues; errors: Record<string, string> } {
  const values: ParsedInputValues = {};
  const errors: Record<string, string> = {};

  for (const input of visibleCalculatorInputs(definition, raw)) {
    const rawValue = (raw[input.id] ?? input.defaultValue).trim();
    const required = input.required !== false;

    if (!rawValue) {
      if (required) errors[input.id] = `${input.label} is required.`;
      else values[input.id] = undefined;
      continue;
    }

    if (input.type === "number" || input.type === "slider") {
      const parsed = Number(rawValue);
      if (!Number.isFinite(parsed)) {
        errors[input.id] = `${input.label} must be a valid number.`;
        continue;
      }
      if (input.min !== undefined && parsed < input.min) {
        errors[input.id] = `${input.label} must be at least ${input.min}.`;
        continue;
      }
      if (input.max !== undefined && parsed > input.max) {
        errors[input.id] = `${input.label} must be no more than ${input.max}.`;
        continue;
      }
      values[input.id] = parsed;
      continue;
    }

    if (input.type === "select") {
      if (!input.options.some((option) => option.value === rawValue)) {
        errors[input.id] = `Choose a valid ${input.label.toLowerCase()}.`;
        continue;
      }
      values[input.id] = rawValue;
      continue;
    }

    if (!parseDateValue(rawValue)) {
      errors[input.id] = `${input.label} must be a valid date.`;
      continue;
    }
    if (input.min && rawValue < input.min) {
      errors[input.id] = `${input.label} must be on or after ${input.min}.`;
      continue;
    }
    if (input.max && rawValue > input.max) {
      errors[input.id] = `${input.label} must be on or before ${input.max}.`;
      continue;
    }
    values[input.id] = rawValue;
  }

  return { values, errors };
}

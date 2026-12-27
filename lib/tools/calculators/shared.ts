import type { NumberInput, SelectInput } from "../types";

export const currencyOptions = [
  { value: "USD", label: "US dollar (USD)" },
  { value: "EUR", label: "Euro (EUR)" },
  { value: "GBP", label: "British pound (GBP)" },
  { value: "CAD", label: "Canadian dollar (CAD)" },
  { value: "AUD", label: "Australian dollar (AUD)" },
  { value: "INR", label: "Indian rupee (INR)" },
];

export function currencyInput(defaultValue = "USD"): SelectInput {
  return {
    id: "currency",
    type: "select",
    label: "Currency",
    help: "Changes formatting only. No exchange-rate conversion is applied.",
    defaultValue,
    options: currencyOptions,
  };
}

export function moneyInput(
  id: string,
  label: string,
  defaultValue: string,
  help?: string,
  overrides: Partial<NumberInput> = {},
): NumberInput {
  return {
    id,
    type: "number",
    label,
    help,
    defaultValue,
    min: 0,
    step: 0.01,
    inputMode: "decimal",
    ...overrides,
  };
}

export function percentInput(
  id: string,
  label: string,
  defaultValue: string,
  help?: string,
  overrides: Partial<NumberInput> = {},
): NumberInput {
  return moneyInput(id, label, defaultValue, help, { max: 100, step: 0.01, ...overrides });
}

export function countInput(
  id: string,
  label: string,
  defaultValue: string,
  help?: string,
  overrides: Partial<NumberInput> = {},
): NumberInput {
  return {
    id,
    type: "number",
    label,
    help,
    defaultValue,
    min: 0,
    step: 1,
    inputMode: "numeric",
    ...overrides,
  };
}

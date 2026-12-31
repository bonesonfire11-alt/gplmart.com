import type { NumberInput } from "../types";
import { select } from "./define";
import { moneyInput, percentInput } from "./shared";

const illustrativePrice = "Editable illustrative value, not a current tariff or market price. Use the rate on your bill or quote.";

export const tariffInput = (id = "pricePerKwh", label = "Electricity price per kWh", value = "0.18") =>
  moneyInput(id, label, value, illustrativePrice, { step: 0.0001 });

export const fuelPriceInput = (id: string, label: string, value: string, help = illustrativePrice) =>
  moneyInput(id, label, value, help, { step: 0.001 });

export const hoursPerDayInput = (id = "hoursPerDay", value = "4", label = "Hours used per day") =>
  moneyInput(id, label, value, undefined, { max: 24, step: 0.25 });

export const daysPerWeekInput = (value = "7") =>
  moneyInput("daysPerWeek", "Days used per week", value, undefined, { max: 7, step: 0.5 });

export const powerInput = (id: string, label: string, value: string, extra: Partial<NumberInput> = {}) =>
  moneyInput(id, label, value, extra.help, { step: 1, inputMode: "decimal", ...extra });

export const powerUnitSelect = (id = "powerUnit", extra: Parameters<typeof select>[4] = {}) =>
  select(id, "Power unit", [["w", "Watts (W)"], ["kw", "Kilowatts (kW)"]], undefined, extra);

export const kwhInput = (id: string, label: string, value: string, help?: string, extra: Partial<NumberInput> = {}) =>
  moneyInput(id, label, value, help, { step: 0.1, inputMode: "decimal", ...extra });

export const editablePercent = (id: string, label: string, value: string, help?: string, extra: Partial<NumberInput> = {}) =>
  percentInput(id, label, value, help, { step: 0.1, ...extra });

export const energyEfficiencyInput = (id: string, label: string, value: string, help?: string) =>
  editablePercent(id, label, value, help ?? "Enter the efficiency for the complete conversion path you are modeling.", { min: 1 });

export const applianceRowsHelp = "Use measured average watts where possible. Nameplate power can overstate cycling appliances.";

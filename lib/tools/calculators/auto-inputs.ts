import type { NumberInput, SelectInput } from "../types";
import { select } from "./define";
import { moneyInput } from "./shared";

const illustrativePrice = "Editable illustrative value, not a current market price. Use your own pump, tariff, quote or invoice.";

export const distanceUnitSelect = () => select("distanceUnit", "Distance unit", [["mi", "Miles"], ["km", "Kilometers"]]);

export const fuelUnitSelect = (id = "fuelUnit", extra: Partial<SelectInput> = {}) =>
  select(id, "Fuel unit", [["us-gal", "US gallons"], ["imp-gal", "Imperial gallons"], ["l", "Liters"]], undefined, extra);

export const fuelPriceUnitSelect = (extra: Partial<SelectInput> = {}) =>
  select("fuelPriceUnit", "Fuel price unit", [["us-gal", "Per US gallon"], ["imp-gal", "Per imperial gallon"], ["l", "Per liter"]], "US and imperial gallons are different units.", extra);

export const economyUnitSelect = (id = "economyUnit", extra: Partial<SelectInput> = {}) =>
  select(id, "Fuel economy unit", [["mpg-us", "MPG (US)"], ["mpg-imperial", "MPG (imperial)"], ["l100km", "L/100 km"], ["kmpl", "km/L"]], undefined, extra);

export const evEfficiencyUnitSelect = (id = "evEfficiencyUnit", extra: Partial<SelectInput> = {}) =>
  select(id, "EV efficiency unit", [["mi-kwh", "mi/kWh"], ["km-kwh", "km/kWh"], ["kwh-100mi", "kWh/100 mi"], ["kwh-100km", "kWh/100 km"]], undefined, extra);

export const autoPriceInput = (id: string, label: string, value: string, help = illustrativePrice, extra: Partial<NumberInput> = {}) =>
  moneyInput(id, label, value, help, { step: 0.001, ...extra });

export const autoMoneyInput = (id: string, label: string, value: string, help?: string, extra: Partial<NumberInput> = {}) =>
  moneyInput(id, label, value, help ?? "Editable illustrative value. Replace it with your quote or invoice.", extra);

import type { CalculationResult, ParsedInputValues, ParsedRow, ResultTable } from "../types";
import { invalid, money, num, numberValue, percent, rowsValue, text } from "./helpers";

const DAYS_PER_MONTH = 30.4375;
const DAYS_PER_YEAR = 365.25;

const powerWatts = (power: number, unit: unknown) => (unit === "kw" ? power * 1000 : power);
const durationText = (hours: number | null) => {
  if (hours === null || !Number.isFinite(hours)) return "Not applicable";
  const minutes = Math.round(hours * 60);
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}m`;
};
const positive = (input: number) => Number.isFinite(input) && input > 0;
const nonNegative = (input: number) => Number.isFinite(input) && input >= 0;
const rowNumber = (row: ParsedRow, key: string) => Number(row[key]);
const rowName = (row: ParsedRow, fallback: string) => String(row.name || fallback).slice(0, 60);

/** Whole-home bill from several appliances, fixed charges and tax. */
export function calculateElectricityBill(v: ParsedInputValues): CalculationResult {
  const rate = num(v, "pricePerKwh");
  const fixed = num(v, "fixedMonthly");
  const taxPct = num(v, "taxPct");
  if (!nonNegative(rate)) return invalid({ pricePerKwh: "Enter an electricity price of zero or more." });
  const appliances = rowsValue(v, "appliances").map((row, index) => {
    const watts = powerWatts(rowNumber(row, "power"), row.powerUnit);
    const hours = rowNumber(row, "hoursPerDay");
    const daysPerWeek = rowNumber(row, "daysPerWeek");
    const quantity = rowNumber(row, "quantity");
    const dailyKwh = (watts / 1000) * hours * (daysPerWeek / 7) * quantity;
    const monthlyKwh = dailyKwh * DAYS_PER_MONTH;
    return { name: rowName(row, `Appliance ${index + 1}`), watts, hours, daysPerWeek, quantity, dailyKwh, monthlyKwh, annualKwh: dailyKwh * DAYS_PER_YEAR, monthlyCost: monthlyKwh * rate };
  });
  if (appliances.some((a) => !nonNegative(a.watts) || !nonNegative(a.hours) || !nonNegative(a.daysPerWeek) || !positive(a.quantity))) return invalid({ appliances: "Each appliance needs valid power, hours, days and quantity." });
  const dailyKwh = appliances.reduce((total, a) => total + a.dailyKwh, 0);
  const monthlyKwh = dailyKwh * DAYS_PER_MONTH;
  const annualKwh = dailyKwh * DAYS_PER_YEAR;
  const monthlyEnergy = monthlyKwh * rate;
  const monthlyBeforeTax = monthlyEnergy + fixed;
  const monthlyTax = (monthlyBeforeTax * taxPct) / 100;
  const monthlyTotal = monthlyBeforeTax + monthlyTax;
  const annualTotal = monthlyTotal * 12;
  const table: ResultTable = {
    caption: "Appliance-wise monthly breakdown",
    columns: ["Appliance", "Monthly kWh", "Monthly cost", "Share of energy"],
    rows: appliances.map((a) => ({ label: a.name, values: [numberValue(a.monthlyKwh, 2), money(a.monthlyCost), percent(monthlyKwh > 0 ? (a.monthlyKwh / monthlyKwh) * 100 : 0, 1)] })),
  };
  return {
    errors: {},
    results: [
      { label: "Estimated monthly bill", value: money(monthlyTotal), primary: true },
      { label: "Estimated annual cost", value: money(annualTotal), primary: true },
      { label: "Daily consumption", value: numberValue(dailyKwh, 3) },
      { label: "Monthly consumption", value: numberValue(monthlyKwh, 2) },
      { label: "Annual consumption", value: numberValue(annualKwh, 1) },
      { label: "Monthly energy charges", value: money(monthlyEnergy) },
      { label: "Fixed charges per month", value: money(fixed) },
      { label: "Taxes per month", value: money(monthlyTax) },
      { label: "Average cost per kWh all-in", value: money(monthlyKwh > 0 ? monthlyTotal / monthlyKwh : null, 4) },
    ],
    chart: { title: "Monthly bill composition", bars: [{ label: "Energy", value: monthlyEnergy, display: money(monthlyEnergy) }, { label: "Fixed charges", value: fixed, display: money(fixed) }, { label: "Taxes", value: monthlyTax, display: money(monthlyTax) }] },
    table,
    note: "Fixed charges and taxes are monthly estimates. Utility demand charges, tiered rates and time-of-use periods are not inferred.",
  };
}

/** Single-load power-to-energy conversion, optionally priced. */
export function calculateKwhConsumption(v: ParsedInputValues): CalculationResult {
  let watts: number;
  if (v.inputMode === "amps") {
    watts = num(v, "amps") * num(v, "volts") * (num(v, "powerFactorPct") / 100);
    if (!positive(num(v, "amps")) || !positive(num(v, "volts"))) return invalid({ amps: "Enter valid amps and volts." });
  } else {
    watts = powerWatts(num(v, "power"), v.powerUnit);
    if (!nonNegative(watts)) return invalid({ power: "Enter a valid power draw." });
  }
  const hours = num(v, "hoursPerDay");
  const days = num(v, "days");
  const rate = num(v, "pricePerKwh");
  if (!positive(days)) return invalid({ days: "Enter a measurement period of at least one day." });
  const total = (watts / 1000) * hours * days;
  const daily = days > 0 ? total / days : 0;
  return {
    errors: {},
    results: [
      { label: `Energy over ${numberValue(days, 0).value} days`, value: numberValue(total, 3), primary: true },
      { label: "Average power", value: numberValue(watts / 1000, 3) },
      { label: "Energy per day", value: numberValue(daily, 3) },
      { label: "Monthly equivalent", value: numberValue(daily * DAYS_PER_MONTH, 2) },
      { label: "Annual equivalent", value: numberValue(daily * DAYS_PER_YEAR, 1) },
      { label: "Cost for the period", value: money(total * rate) },
      { label: "Monthly cost equivalent", value: money(daily * DAYS_PER_MONTH * rate) },
    ],
    table: { caption: "Usage duration scenarios", columns: ["Duration", "Energy", "Cost"], rows: [1, 7, 30, 365].map((d) => ({ label: `${d} day${d === 1 ? "" : "s"}`, values: [numberValue((watts / 1000) * hours * d, 2), money((watts / 1000) * hours * d * rate)] })) },
    note: "Use measured average power for cycling appliances. Nameplate watts are a maximum or running draw, not necessarily the average.",
  };
}

function cyclingHvacCost(v: ParsedInputValues, kind: "ac" | "heater"): CalculationResult {
  const ratedWatts = powerWatts(num(v, "ratedPower"), v.powerUnit);
  const duty = num(v, "dutyCyclePct") / 100;
  const hours = num(v, "hoursPerDay");
  const daysPerWeek = num(v, "daysPerWeek");
  const months = num(v, "seasonMonths");
  const rate = num(v, "pricePerKwh");
  if (!positive(ratedWatts)) return invalid({ ratedPower: "Enter the rated running power." });
  if (!positive(months)) return invalid({ seasonMonths: "Enter at least one month of seasonal use." });
  const averageKw = (ratedWatts / 1000) * duty;
  const dailyKwh = averageKw * hours * (daysPerWeek / 7);
  const monthlyKwh = dailyKwh * DAYS_PER_MONTH;
  const seasonKwh = monthlyKwh * months;
  const annualKwh = seasonKwh;
  const monthlyCost = monthlyKwh * rate;
  const annualCost = annualKwh * rate;
  const fullPowerMonthly = (ratedWatts / 1000) * hours * (daysPerWeek / 7) * DAYS_PER_MONTH;
  const label = kind === "ac" ? "cooling" : "heating";
  return {
    errors: {},
    results: [
      { label: `Cost per active ${label} month`, value: money(monthlyCost), primary: true },
      { label: `Estimated annual ${label} cost`, value: money(annualCost), primary: true },
      { label: "Rated input power", value: numberValue(ratedWatts / 1000, 3) },
      { label: "Average power after duty cycle", value: numberValue(averageKw, 3) },
      { label: "Energy per active month", value: numberValue(monthlyKwh, 1) },
      { label: "Energy per year", value: numberValue(annualKwh, 1) },
      { label: "Cost if it ran at full power continuously", value: money(fullPowerMonthly * rate) },
      { label: "Duty-cycle reduction", value: percent((1 - duty) * 100, 1) },
    ],
    chart: { title: "Rated versus average monthly energy", bars: [{ label: "Full rated power", value: fullPowerMonthly, display: numberValue(fullPowerMonthly, 1) }, { label: "Duty-cycle average", value: monthlyKwh, display: numberValue(monthlyKwh, 1) }] },
    table: { caption: "Seasonal sensitivity", columns: ["Duty cycle", "Monthly kWh", "Monthly cost", "Annual cost"], rows: [-20, 0, 20].map((delta) => {
      const d = Math.max(0, Math.min(100, num(v, "dutyCyclePct") + delta)) / 100;
      const mkwh = (ratedWatts / 1000) * d * hours * (daysPerWeek / 7) * DAYS_PER_MONTH;
      return { label: `${Math.round(d * 100)}% duty`, values: [numberValue(mkwh, 1), money(mkwh * rate), money(mkwh * months * rate)] };
    }) },
    note: `Rated power is the draw while the ${kind === "ac" ? "compressor or unit" : "heating element"} is actively running. Average consumption is lower when the thermostat or compressor cycles. Weather, sizing, insulation and controls can move real use substantially.`,
  };
}

export function calculateAcElectricityCost(v: ParsedInputValues): CalculationResult {
  return cyclingHvacCost(v, "ac");
}

export function calculateHeaterElectricityCost(v: ParsedInputValues): CalculationResult {
  return cyclingHvacCost(v, "heater");
}

/** Total ownership comparison for two or more appliance choices. */
export function calculateApplianceCostComparison(v: ParsedInputValues): CalculationResult {
  const years = num(v, "years");
  const rate = num(v, "pricePerKwh");
  if (!positive(years)) return invalid({ years: "Enter an ownership period above zero." });
  const appliances = rowsValue(v, "appliances").map((row, index) => {
    const watts = rowNumber(row, "powerWatts");
    const hours = rowNumber(row, "hoursPerDay");
    const purchase = rowNumber(row, "purchaseCost");
    const maintenance = rowNumber(row, "maintenanceYearly");
    const annualKwh = (watts / 1000) * hours * DAYS_PER_YEAR;
    const annualCost = annualKwh * rate + maintenance;
    const lifetime = purchase + annualCost * years;
    return { name: rowName(row, `Appliance ${String.fromCharCode(65 + index)}`), watts, hours, purchase, maintenance, annualKwh, annualCost, lifetime };
  });
  if (appliances.length < 2) return invalid({ appliances: "Add at least two appliances to compare." });
  if (appliances.some((a) => !nonNegative(a.watts) || !nonNegative(a.hours) || !nonNegative(a.purchase) || !nonNegative(a.maintenance))) return invalid({ appliances: "Each appliance needs valid non-negative values." });
  const best = appliances.reduce((winner, a) => (a.lifetime < winner.lifetime ? a : winner));
  const worst = appliances.reduce((winner, a) => (a.lifetime > winner.lifetime ? a : winner));
  const cheapestPurchase = appliances.reduce((winner, a) => (a.purchase < winner.purchase ? a : winner));
  const efficientAlternative = appliances.filter((a) => a.purchase > cheapestPurchase.purchase && a.annualCost < cheapestPurchase.annualCost).sort((a, b) => a.lifetime - b.lifetime)[0];
  const breakEven = efficientAlternative ? (efficientAlternative.purchase - cheapestPurchase.purchase) / (cheapestPurchase.annualCost - efficientAlternative.annualCost) : null;
  return {
    errors: {},
    results: [
      { label: "Lowest lifetime cost", value: text(best.name), primary: true },
      { label: `Savings over ${years} years`, value: money(worst.lifetime - best.lifetime), primary: true },
      { label: `${best.name} lifetime cost`, value: money(best.lifetime) },
      { label: `${best.name} annual operating cost`, value: money(best.annualCost) },
      { label: `${best.name} annual energy`, value: numberValue(best.annualKwh, 1) },
      { label: efficientAlternative ? `Break-even for ${efficientAlternative.name}` : "Efficient-model break-even", value: efficientAlternative ? numberValue(breakEven, 2) : text("Not applicable") },
    ],
    chart: { title: `Total cost over ${years} years`, bars: appliances.map((a) => ({ label: a.name, value: a.lifetime, display: money(a.lifetime) })) },
    table: { caption: "Appliance ownership comparison", columns: ["Appliance", "Purchase", "Annual energy", "Annual operating", `Cost in ${years} years`], rows: appliances.map((a) => ({ label: a.name, values: [money(a.purchase), numberValue(a.annualKwh, 1), money(a.annualCost), money(a.lifetime)] })) },
    note: "Break-even is the purchase-price difference divided by annual operating savings. It ignores financing, resale value, repairs outside the maintenance input and performance differences between products.",
  };
}

export function calculateTimeOfUseCost(v: ParsedInputValues): CalculationResult {
  const periods = [
    ["Peak", num(v, "peakKwh"), num(v, "peakRate")],
    ["Shoulder", num(v, "shoulderKwh"), num(v, "shoulderRate")],
    ["Off-peak", num(v, "offPeakKwh"), num(v, "offPeakRate")],
  ] as const;
  if (periods.some(([, kwh, rate]) => !nonNegative(kwh) || !nonNegative(rate))) return invalid({ peakKwh: "Consumption and rates must be valid non-negative numbers." });
  const totalKwh = periods.reduce((sum, [, kwh]) => sum + kwh, 0);
  if (!positive(totalKwh)) return invalid({ peakKwh: "Enter consumption in at least one tariff period." });
  const energyCost = periods.reduce((sum, [, kwh, rate]) => sum + kwh * rate, 0);
  const fixed = num(v, "fixedMonthly");
  const flatRate = num(v, "flatRate");
  const touTotal = energyCost + fixed;
  const flatTotal = totalKwh * flatRate + fixed;
  const saving = flatTotal - touTotal;
  const table: ResultTable = {
    caption: "Tariff comparison",
    columns: ["Plan", "Energy cost", "Fixed charges", "Monthly total", "Blended rate"],
    rows: [
      { label: "Time-of-use", values: [money(energyCost), money(fixed), money(touTotal), money(energyCost / totalKwh, 4)] },
      { label: "Flat tariff", values: [money(totalKwh * flatRate), money(fixed), money(flatTotal), money(flatRate, 4)] },
    ],
  };
  return {
    errors: {},
    results: [
      { label: "Time-of-use monthly cost", value: money(touTotal), primary: true },
      { label: "Flat-tariff monthly cost", value: money(flatTotal), primary: true },
      { label: saving >= 0 ? "Monthly saving with time-of-use" : "Extra monthly cost of time-of-use", value: money(Math.abs(saving)), tone: saving >= 0 ? "positive" : "negative" },
      { label: "Annual difference", value: money(saving * 12), tone: saving >= 0 ? "positive" : "negative" },
      { label: "Total monthly consumption", value: numberValue(totalKwh, 1) },
      { label: "Effective time-of-use rate", value: money(energyCost / totalKwh, 4) },
      { label: "Peak share of energy cost", value: percent(energyCost > 0 ? (periods[0][1] * periods[0][2] / energyCost) * 100 : 0, 1) },
    ],
    chart: { title: "Cost by tariff period", bars: periods.map(([label, kwh, rate]) => ({ label, value: kwh * rate, display: money(kwh * rate) })) },
    table,
    schedules: [{ caption: "Consumption by period", columns: ["Period", "kWh", "Rate", "Cost"], rows: periods.map(([label, kwh, rate]) => ({ label, values: [numberValue(kwh, 1), money(rate, 4), money(kwh * rate)] })) }],
    note: "This uses the consumption split you enter. It does not know your utility's exact peak windows, weekend rules, demand charges or seasonal price changes.",
  };
}

export function calculateStandbyPowerCost(v: ParsedInputValues): CalculationResult {
  const rate = num(v, "pricePerKwh");
  const reduction = num(v, "reductionPct") / 100;
  const devices = rowsValue(v, "devices").map((row, index) => {
    const watts = rowNumber(row, "standbyWatts") * rowNumber(row, "quantity");
    const hours = rowNumber(row, "hoursPerDay");
    const annualKwh = (watts / 1000) * hours * 365;
    return { name: rowName(row, `Device ${index + 1}`), watts, hours, annualKwh, annualCost: annualKwh * rate };
  });
  if (devices.some((d) => !nonNegative(d.watts) || !nonNegative(d.hours))) return invalid({ devices: "Each device needs valid standby watts, quantity and hours." });
  const annualKwh = devices.reduce((sum, d) => sum + d.annualKwh, 0);
  const annualCost = annualKwh * rate;
  return {
    errors: {},
    results: [
      { label: "Annual standby cost", value: money(annualCost), primary: true },
      { label: "Annual standby energy", value: numberValue(annualKwh, 1), primary: true },
      { label: "Average monthly cost", value: money(annualCost / 12) },
      { label: "Average daily cost", value: money(annualCost / 365) },
      { label: "Continuous average draw", value: numberValue((annualKwh * 1000) / 8760, 1) },
      { label: `Potential saving if reduced ${Math.round(reduction * 100)}%`, value: money(annualCost * reduction), tone: "positive" },
    ],
    chart: { title: "Annual cost by device", bars: devices.map((d) => ({ label: d.name, value: d.annualCost, display: money(d.annualCost) })) },
    table: { caption: "Standby consumption breakdown", columns: ["Device", "Annual kWh", "Annual cost"], rows: devices.map((d) => ({ label: d.name, values: [numberValue(d.annualKwh, 1), money(d.annualCost)] })) },
    note: "Potential savings are not guaranteed: some standby functions are useful, and smart plugs or power strips have their own small draw. Measure devices with a plug-in meter for the best input.",
  };
}

export function calculateHeatPumpOperatingCost(v: ParsedInputValues): CalculationResult {
  const heat = num(v, "heatDemandKwh");
  const scop = num(v, "scop");
  const hotWater = num(v, "hotWaterKwh");
  const hotWaterCop = num(v, "hotWaterCop");
  const backupShare = num(v, "backupSharePct") / 100;
  const rate = num(v, "pricePerKwh");
  const maintenance = num(v, "maintenanceYearly");
  if (!positive(scop) || !positive(hotWaterCop)) return invalid({ scop: "Performance factors must be above zero." });
  const heatPumpSpace = heat * (1 - backupShare);
  const electricBackup = heat * backupShare;
  const spaceElectricity = heatPumpSpace / scop + electricBackup;
  const waterElectricity = hotWater / hotWaterCop;
  const totalElectricity = spaceElectricity + waterElectricity;
  const energyCost = totalElectricity * rate;
  const totalCost = energyCost + maintenance;
  const resistanceCost = (heat + hotWater) * rate;
  return {
    errors: {},
    results: [
      { label: "Annual operating cost", value: money(totalCost), primary: true },
      { label: "Annual electricity use", value: numberValue(totalElectricity, 0), primary: true },
      { label: "Average monthly cost", value: money(totalCost / 12) },
      { label: "Space-heating electricity", value: numberValue(spaceElectricity, 0) },
      { label: "Hot-water electricity", value: numberValue(waterElectricity, 0) },
      { label: "Electricity cost", value: money(energyCost) },
      { label: "Maintenance allowance", value: money(maintenance) },
      { label: "Estimated saving vs resistance heat", value: money(resistanceCost - energyCost), tone: "positive" },
      { label: "Overall heat-to-electricity ratio", value: numberValue(totalElectricity > 0 ? (heat + hotWater) / totalElectricity : null, 2) },
    ],
    chart: { title: "Annual electricity use", bars: [{ label: "Heat pump system", value: totalElectricity, display: numberValue(totalElectricity, 0) }, { label: "Resistance heat", value: heat + hotWater, display: numberValue(heat + hotWater, 0) }] },
    table: { caption: "SCOP sensitivity", columns: ["Seasonal COP", "Electricity", "Energy cost"], rows: [-1, 0, 1].map((delta) => {
      const s = Math.max(0.5, scop + delta);
      const kwh = heatPumpSpace / s + electricBackup + waterElectricity;
      return { label: `SCOP ${s.toFixed(1)}`, values: [numberValue(kwh, 0), money(kwh * rate)] };
    }) },
    note: "SCOP must match the climate and flow-temperature basis of the heat demand entered. This is an operating-energy estimate, not heat-loss sizing, system design, installation guidance or a safety assessment.",
  };
}

export function calculateLedEnergySavings(v: ParsedInputValues): CalculationResult {
  const bulbs = num(v, "bulbs");
  const oldW = num(v, "oldWatts");
  const ledW = num(v, "ledWatts");
  const hours = num(v, "hoursPerDay");
  const rate = num(v, "pricePerKwh");
  const years = num(v, "years");
  const ledPrice = num(v, "ledPrice");
  const oldPrice = num(v, "oldPrice");
  const ledLife = num(v, "ledLifeHours");
  const oldLife = num(v, "oldLifeHours");
  if (!positive(bulbs) || !positive(hours) || !positive(years) || !positive(ledLife) || !positive(oldLife)) return invalid({ bulbs: "Bulbs, hours, years and rated lives must be above zero." });
  const annualOldKwh = bulbs * (oldW / 1000) * hours * 365;
  const annualLedKwh = bulbs * (ledW / 1000) * hours * 365;
  const savedKwh = annualOldKwh - annualLedKwh;
  const annualSaving = savedKwh * rate;
  const operatingHours = hours * 365 * years;
  const oldBulbsPerSocket = Math.ceil(operatingHours / oldLife);
  const ledBulbsPerSocket = Math.ceil(operatingHours / ledLife);
  const oldTotal = annualOldKwh * rate * years + oldBulbsPerSocket * oldPrice * bulbs;
  const ledTotal = annualLedKwh * rate * years + ledBulbsPerSocket * ledPrice * bulbs;
  const incrementalCost = Math.max(0, (ledPrice - oldPrice) * bulbs);
  const paybackMonths = annualSaving > 0 ? (incrementalCost / annualSaving) * 12 : null;
  return {
    errors: {},
    results: [
      { label: "Annual energy savings", value: numberValue(savedKwh, 1), primary: true },
      { label: "Annual cost savings", value: money(annualSaving), primary: true },
      { label: `Net savings over ${years} years`, value: money(oldTotal - ledTotal), tone: oldTotal >= ledTotal ? "positive" : "negative" },
      { label: "Payback on higher LED price", value: paybackMonths === null ? text("Not applicable") : numberValue(paybackMonths, 1) },
      { label: "Old-bulb annual energy", value: numberValue(annualOldKwh, 1) },
      { label: "LED annual energy", value: numberValue(annualLedKwh, 1) },
      { label: "Energy reduction", value: percent(annualOldKwh > 0 ? (savedKwh / annualOldKwh) * 100 : 0, 1) },
      { label: "Replacement bulbs over period", value: text(`${oldBulbsPerSocket * bulbs} old vs ${ledBulbsPerSocket * bulbs} LED`) },
    ],
    chart: { title: `Total cost over ${years} years`, bars: [{ label: "Existing bulbs", value: oldTotal, display: money(oldTotal) }, { label: "LED bulbs", value: ledTotal, display: money(ledTotal) }] },
    table: { caption: "Energy and ownership cost", columns: ["Option", "Annual kWh", "Energy cost over period", "Bulb cost", "Total"], rows: [
      { label: "Existing bulbs", values: [numberValue(annualOldKwh, 1), money(annualOldKwh * rate * years), money(oldBulbsPerSocket * oldPrice * bulbs), money(oldTotal)] },
      { label: "LED bulbs", values: [numberValue(annualLedKwh, 1), money(annualLedKwh * rate * years), money(ledBulbsPerSocket * ledPrice * bulbs), money(ledTotal)] },
    ] },
    note: "Rated life is an estimate under test conditions. Dimming, heat, switching cycles, enclosed fixtures and product quality can shorten real life. Match light output in lumens rather than watts.",
  };
}

function capacityWh(value: number, unit: unknown, voltage: number): number {
  if (unit === "wh") return value;
  if (unit === "mah") return (value / 1000) * voltage;
  return value * voltage;
}

export function calculateBatteryRuntime(v: ParsedInputValues): CalculationResult {
  const voltage = num(v, "voltage");
  const nominalWh = capacityWh(num(v, "capacity"), v.capacityUnit, voltage);
  const usable = num(v, "usablePct") / 100;
  const efficiency = num(v, "efficiencyPct") / 100;
  const load = num(v, "loadWatts");
  const idle = num(v, "idleWatts");
  if (!positive(nominalWh)) return invalid({ capacity: "Enter a valid battery capacity and voltage." });
  if (!positive(efficiency)) return invalid({ efficiencyPct: "Efficiency must be above zero." });
  const outputWh = nominalWh * usable * efficiency;
  const totalLoad = load + idle;
  if (!positive(totalLoad)) return invalid({ loadWatts: "Enter a load above zero, or include the system idle draw." });
  const hours = outputWh / totalLoad;
  return {
    errors: {},
    results: [
      { label: "Estimated runtime", value: text(durationText(hours)), primary: true },
      { label: "Runtime in hours", value: numberValue(hours, 2), primary: true },
      { label: "Nominal battery energy", value: numberValue(nominalWh, 1) },
      { label: "Usable output energy", value: numberValue(outputWh, 1) },
      { label: "Total continuous load", value: numberValue(totalLoad, 1) },
      { label: "Energy used per hour", value: numberValue(totalLoad, 1) },
      { label: "Reserve retained", value: numberValue(nominalWh * (1 - usable), 1) },
    ],
    chart: { title: "Battery energy allocation", bars: [{ label: "Usable output", value: outputWh, display: numberValue(outputWh, 1) }, { label: "Reserve and losses", value: nominalWh - outputWh, display: numberValue(nominalWh - outputWh, 1) }] },
    table: { caption: "Load sensitivity", columns: ["Load", "Runtime", "Output energy"], rows: [0.5, 1, 2].map((factor) => {
      const w = totalLoad * factor;
      return { label: `${numberValue(w, 1).value} W`, values: [text(durationText(outputWh / w)), numberValue(outputWh, 1)] };
    }) },
    note: "A constant-power planning estimate. Real runtime changes with discharge rate, temperature, age, voltage cutoff, inverter idle draw and load cycling. This page does not provide wiring, installation or battery-modification instructions.",
  };
}

export function calculateGeneratorFuelCost(v: ParsedInputValues): CalculationResult {
  const ratedKw = num(v, "ratedKw");
  const loadPct = num(v, "loadPct") / 100;
  const noLoad = num(v, "noLoadFuel");
  const fullLoad = num(v, "fullLoadFuel");
  const price = num(v, "fuelPrice");
  const hoursDay = num(v, "hoursPerDay");
  const days = num(v, "days");
  const onHand = num(v, "fuelOnHand");
  if (!positive(ratedKw)) return invalid({ ratedKw: "Enter the rated running power." });
  if (!nonNegative(noLoad) || !positive(fullLoad) || fullLoad < noLoad) return invalid({ fullLoadFuel: "Full-load consumption must be at least the no-load consumption." });
  const perHour = noLoad + (fullLoad - noLoad) * loadPct;
  const totalHours = hoursDay * days;
  const fuel = perHour * totalHours;
  const cost = fuel * price;
  const outputKwh = ratedKw * loadPct * totalHours;
  const runtime = perHour > 0 && onHand > 0 ? onHand / perHour : null;
  const fuelUnit = v.fuelType === "natural-gas" ? "ft³" : v.fuelType === "propane" ? "gal propane" : "gal";
  return {
    errors: {},
    results: [
      { label: `Fuel per hour (${fuelUnit})`, value: numberValue(perHour, 3), primary: true },
      { label: `Total fuel needed (${fuelUnit})`, value: numberValue(fuel, 2), primary: true },
      { label: "Total fuel cost", value: money(cost) },
      { label: "Cost per hour", value: money(perHour * price) },
      { label: "Cost per day", value: money(perHour * hoursDay * price) },
      { label: "Electricity generated", value: numberValue(outputKwh, 1) },
      { label: "Fuel cost per kWh generated", value: money(outputKwh > 0 ? cost / outputKwh : null, 3) },
      { label: "Runtime from fuel on hand", value: runtime === null ? text("Not entered") : text(durationText(runtime)) },
    ],
    chart: { title: "Load sensitivity", bars: [25, 50, 75, 100].map((load) => {
      const f = noLoad + (fullLoad - noLoad) * (load / 100);
      return { label: `${load}% load`, value: f, display: numberValue(f, 2) };
    }) },
    table: { caption: "Outage or project duration", columns: ["Duration", "Fuel", "Cost", "Energy generated"], rows: [1, 3, 7].map((d) => {
      const f = perHour * hoursDay * d;
      const kwh = ratedKw * loadPct * hoursDay * d;
      return { label: `${d} day${d === 1 ? "" : "s"}`, values: [numberValue(f, 1), money(f * price), numberValue(kwh, 1)] };
    }) },
    note: "Consumption is linearly interpolated between the no-load and full-load figures you enter. Manufacturer data at the same load is more accurate. Never refuel a hot generator or run one indoors or near openings.",
  };
}

export function calculateSolarPayback(v: ParsedInputValues): CalculationResult {
  const grossCost = num(v, "installationCost");
  const incentive = num(v, "incentive");
  const cost = Math.max(0, grossCost - incentive);
  const yearOneGeneration = num(v, "annualGenerationKwh");
  const selfUse = num(v, "selfConsumptionPct") / 100;
  const retail = num(v, "retailRate");
  const exportRate = num(v, "exportRate");
  const maintenance = num(v, "maintenanceYearly");
  const degradation = num(v, "degradationPct") / 100;
  const escalation = num(v, "escalationPct") / 100;
  const years = Math.min(40, Math.max(1, Math.round(num(v, "years"))));
  if (!positive(yearOneGeneration)) return invalid({ annualGenerationKwh: "Enter estimated annual generation above zero." });
  const rows = Array.from({ length: years }, (_, index) => {
    const year = index + 1;
    const generation = yearOneGeneration * (1 - degradation) ** index;
    const rate = retail * (1 + escalation) ** index;
    const savings = generation * (selfUse * rate + (1 - selfUse) * exportRate) - maintenance;
    return { year, generation, savings };
  });
  let cumulative = -cost;
  let payback: number | null = null;
  const cumulativePositions: number[] = [];
  const schedule = rows.map((row) => {
    const before = cumulative;
    cumulative += row.savings;
    cumulativePositions.push(cumulative);
    if (payback === null && cumulative >= 0) payback = row.year - 1 + (row.savings > 0 ? Math.max(0, -before / row.savings) : 0);
    return { label: `Year ${row.year}`, values: [numberValue(row.generation, 0), money(row.savings), money(cumulative)] };
  });
  const firstYear = rows[0]!.savings;
  const net = cumulative;
  const milestoneYears = [...new Set([1, 5, 10, 15, 20, 25, 30, years].filter((year) => year <= years))];
  return {
    errors: {},
    results: [
      { label: "First-year net savings", value: money(firstYear), primary: true },
      { label: "Estimated payback period", value: payback === null ? text(`Not within ${years} years`) : numberValue(payback, 1), primary: true },
      { label: `Net cumulative position after ${years} years`, value: money(net), tone: net >= 0 ? "positive" : "negative" },
      { label: "Net system cost", value: money(cost) },
      { label: `Total generation over ${years} years`, value: numberValue(rows.reduce((sum, row) => sum + row.generation, 0), 0) },
      { label: "Year-one value per generated kWh", value: money(selfUse * retail + (1 - selfUse) * exportRate, 4) },
    ],
    chart: { title: "Cumulative cash position", bars: milestoneYears.map((year) => ({ label: `Year ${year}`, value: cumulativePositions[year - 1]!, display: money(cumulativePositions[year - 1]!) })) },
    table: { caption: "Milestone years", columns: ["Year", "Net annual savings", "Cumulative cash position"], rows: milestoneYears.map((year) => ({ label: `Year ${year}`, values: [money(rows[year - 1]!.savings), money(cumulativePositions[year - 1]!)] })) },
    schedules: [{ caption: "Annual cumulative savings", columns: ["Year", "Generation", "Net savings", "Cumulative"], rows: schedule }],
    note: "A scenario calculation, not a guarantee of savings or financial return. It excludes financing, taxes, insurance, inverter replacement, roof work, outages, rate-plan changes and site-specific production risk unless you include them in the editable inputs.",
  };
}

export function calculateSolarPanelSizing(v: ParsedInputValues): CalculationResult {
  const monthly = num(v, "monthlyKwh");
  const offset = num(v, "offsetPct") / 100;
  const sun = num(v, "peakSunHours");
  const loss = num(v, "systemLossPct") / 100;
  const panelW = num(v, "panelWatts");
  const panelArea = num(v, "panelArea");
  const roofArea = num(v, "roofArea");
  if (loss >= 1) return invalid({ systemLossPct: "System losses must be below 100%." });
  if (!positive(monthly) || !positive(sun) || !positive(panelW) || !positive(panelArea)) return invalid({ monthlyKwh: "Consumption, sun hours and panel specifications must be valid." });
  const targetDaily = (monthly * offset) / DAYS_PER_MONTH;
  const performance = 1 - loss;
  const requiredKw = targetDaily / (sun * performance);
  const panels = Math.ceil((requiredKw * 1000) / panelW);
  const installedKw = (panels * panelW) / 1000;
  const annualKwh = installedKw * sun * 365 * performance;
  const areaNeeded = panels * panelArea;
  const fits = roofArea <= 0 ? null : areaNeeded <= roofArea;
  return {
    errors: {},
    results: [
      { label: "Estimated panel count", value: numberValue(panels, 0), primary: true },
      { label: "Required DC system size", value: numberValue(requiredKw, 2), primary: true },
      { label: "Rounded installed size", value: numberValue(installedKw, 2) },
      { label: "Target daily solar energy", value: numberValue(targetDaily, 2) },
      { label: "Estimated first-year generation", value: numberValue(annualKwh, 0) },
      { label: `Roof area needed (${v.areaUnit === "sqft" ? "ft²" : "m²"})`, value: numberValue(areaNeeded, 1) },
      { label: "Does it fit the entered roof area?", value: fits === null ? text("Not entered") : text(fits ? "Yes, before setbacks" : "No") },
    ],
    chart: { title: "Consumption and solar target", bars: [{ label: "Monthly consumption", value: monthly, display: numberValue(monthly, 0) }, { label: "Monthly solar target", value: monthly * offset, display: numberValue(monthly * offset, 0) }] },
    table: { caption: "System-loss sensitivity", columns: ["System losses", "Required kW", "Panels", "Annual kWh"], rows: [-5, 0, 5].map((delta) => {
      const l = Math.max(0, Math.min(80, num(v, "systemLossPct") + delta)) / 100;
      const kw = targetDaily / (sun * (1 - l));
      const count = Math.ceil((kw * 1000) / panelW);
      return { label: `${Math.round(l * 100)}%`, values: [numberValue(kw, 2), numberValue(count, 0), numberValue((count * panelW / 1000) * sun * 365 * (1 - l), 0)] };
    }) },
    note: "A preliminary planning estimate only. It is not a certified electrical design, structural roof assessment, shading study, interconnection design or installation instruction. Use a site-specific production model and qualified professionals.",
  };
}

export function calculateSolarBatteryCapacity(v: ParsedInputValues): CalculationResult {
  const daily = num(v, "dailyBackupKwh");
  const days = num(v, "autonomyDays");
  const dod = num(v, "depthOfDischargePct") / 100;
  const efficiency = num(v, "inverterEfficiencyPct") / 100;
  const voltage = num(v, "systemVoltage");
  const unitKwh = num(v, "batteryUnitKwh");
  if (!positive(daily) || !positive(days) || !positive(dod) || !positive(efficiency) || !positive(voltage) || !positive(unitKwh)) return invalid({ dailyBackupKwh: "Load, autonomy, usable capacity, efficiency, voltage and battery size must be above zero." });
  const required = (daily * days) / (dod * efficiency);
  const ah = (required * 1000) / voltage;
  const units = Math.ceil(required / unitKwh);
  const installed = units * unitKwh;
  return {
    errors: {},
    results: [
      { label: "Required nominal battery capacity", value: numberValue(required, 2), primary: true },
      { label: "Battery bank capacity", value: numberValue(ah, 0), primary: true },
      { label: `Batteries of ${numberValue(unitKwh, 1).value} kWh each`, value: numberValue(units, 0) },
      { label: "Installed nominal capacity", value: numberValue(installed, 2) },
      { label: "Usable backup energy after losses", value: numberValue(installed * dod * efficiency, 2) },
      { label: "Energy required during autonomy", value: numberValue(daily * days, 2) },
    ],
    chart: { title: "Required versus usable energy", bars: [{ label: "Nominal required", value: required, display: numberValue(required, 2) }, { label: "Backup energy needed", value: daily * days, display: numberValue(daily * days, 2) }] },
    table: { caption: "Autonomy sensitivity", columns: ["Autonomy", "Nominal kWh", "Ah at system voltage", "Battery units"], rows: [1, 2, 3].map((d) => {
      const req = (daily * d) / (dod * efficiency);
      return { label: `${d} day${d === 1 ? "" : "s"}`, values: [numberValue(req, 2), numberValue((req * 1000) / voltage, 0), numberValue(Math.ceil(req / unitKwh), 0)] };
    }) },
    note: "A planning estimate for average energy only. It does not size inverter power, surge current, wiring, protection, charging sources or installation. Follow manufacturer and qualified installer guidance.",
  };
}

export function calculatePowerBankCapacity(v: ParsedInputValues): CalculationResult {
  const bankWh = capacityWh(num(v, "bankCapacity"), v.bankUnit, num(v, "bankVoltage"));
  const deviceWh = capacityWh(num(v, "deviceCapacity"), v.deviceUnit, num(v, "deviceVoltage"));
  const efficiency = num(v, "efficiencyPct") / 100;
  const desired = num(v, "desiredCharges");
  const load = num(v, "loadWatts");
  if (!positive(bankWh) || !positive(deviceWh) || !positive(efficiency)) return invalid({ bankCapacity: "Enter valid bank and device capacities, voltages and efficiency." });
  const usableShare = num(v, "usablePct") / 100;
  const delivered = bankWh * usableShare * efficiency;
  const charges = delivered / deviceWh;
  const requiredWh = desired > 0 ? (deviceWh * desired) / (efficiency * usableShare) : null;
  const runtime = load > 0 ? delivered / load : null;
  return {
    errors: {},
    results: [
      { label: "Estimated full device charges", value: numberValue(charges, 2), primary: true },
      { label: "Power bank energy", value: numberValue(bankWh, 1), primary: true },
      { label: "Energy delivered after losses", value: numberValue(delivered, 1) },
      { label: "Device battery energy", value: numberValue(deviceWh, 1) },
      { label: desired > 0 ? `Bank energy needed for ${desired} charge${desired === 1 ? "" : "s"}` : "Bank energy needed", value: numberValue(requiredWh, 1) },
      { label: "Runtime at entered load", value: runtime === null ? text("Not entered") : text(durationText(runtime)) },
      { label: "Airline carry-on reference", value: text(bankWh <= 100 ? "100 Wh or less" : bankWh <= 160 ? "101–160 Wh" : "Above 160 Wh") },
    ],
    chart: { title: "Stored versus delivered energy", bars: [{ label: "Stored energy", value: bankWh, display: numberValue(bankWh, 1) }, { label: "Delivered estimate", value: delivered, display: numberValue(delivered, 1) }] },
    table: { caption: "Efficiency sensitivity", columns: ["Overall efficiency", "Full charges", "Runtime at load"], rows: [-10, 0, 10].map((delta) => {
      const e = Math.max(1, Math.min(100, num(v, "efficiencyPct") + delta)) / 100;
      return { label: `${Math.round(e * 100)}%`, values: [numberValue((bankWh * usableShare * e) / deviceWh, 2), text(load > 0 ? durationText((bankWh * usableShare * e) / load) : "Not entered")] };
    }) },
    note: "mAh is converted using the cell voltage you enter; USB output voltage is not the cell voltage. Heat, cable loss, device charging control and use while charging reduce real charges. The airline line is a reference category only—check current airline and regulator rules.",
  };
}

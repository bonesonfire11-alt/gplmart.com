import type { CalculationResult, ParsedInputValues } from "../types";
import { amortize, levelPayment, sum } from "./amortization";
import { invalid, money, num, numberValue, percent, text } from "./helpers";
import { IMPERIAL_GALLON_LITERS, US_GALLON_LITERS } from "../units";

const KM_PER_MILE = 1.609344;
const positive = (input: number) => Number.isFinite(input) && input > 0;
const nonNegative = (input: number) => Number.isFinite(input) && input >= 0;
const km = (distance: number, unit: unknown) => (unit === "mi" ? distance * KM_PER_MILE : distance);
const miles = (distanceKm: number) => distanceKm / KM_PER_MILE;
const durationText = (hours: number | null) => {
  if (hours === null || !Number.isFinite(hours)) return "Not applicable";
  const minutes = Math.round(hours * 60);
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}m`;
};

function liters(fuel: number, unit: unknown): number {
  if (unit === "us-gal") return fuel * US_GALLON_LITERS;
  if (unit === "imp-gal") return fuel * IMPERIAL_GALLON_LITERS;
  return fuel;
}

function pricePerLiter(price: number, unit: unknown): number {
  if (unit === "us-gal") return price / US_GALLON_LITERS;
  if (unit === "imp-gal") return price / IMPERIAL_GALLON_LITERS;
  return price;
}

/** Fuel consumption normalized to L/100 km. */
export function litersPer100km(economy: number, unit: unknown): number {
  if (!positive(economy)) return Number.NaN;
  if (unit === "mpg-us") return (100 * US_GALLON_LITERS) / (economy * KM_PER_MILE);
  if (unit === "mpg-imperial") return (100 * IMPERIAL_GALLON_LITERS) / (economy * KM_PER_MILE);
  if (unit === "kmpl") return 100 / economy;
  return economy;
}

/** EV driving consumption normalized to kWh/100 km, battery-side. */
export function kwhPer100km(efficiency: number, unit: unknown): number {
  if (!positive(efficiency)) return Number.NaN;
  if (unit === "mi-kwh") return 100 / (efficiency * KM_PER_MILE);
  if (unit === "km-kwh") return 100 / efficiency;
  if (unit === "kwh-100mi") return efficiency * KM_PER_MILE;
  return efficiency;
}

function economyResults(l100: number) {
  const kmplValue = 100 / l100;
  const mpgUs = (100 * US_GALLON_LITERS) / (l100 * KM_PER_MILE);
  const mpgImp = (100 * IMPERIAL_GALLON_LITERS) / (l100 * KM_PER_MILE);
  return { kmplValue, mpgUs, mpgImp };
}

export function calculateFuelEconomy(v: ParsedInputValues): CalculationResult {
  const distanceKm = km(num(v, "distance"), v.distanceUnit);
  const fuelLiters = liters(num(v, "fuelUsed"), v.fuelUnit);
  if (!positive(distanceKm) || !positive(fuelLiters)) return invalid({ distance: "Distance and fuel used must be above zero." });
  const l100 = (fuelLiters / distanceKm) * 100;
  const converted = economyResults(l100);
  const price = pricePerLiter(num(v, "fuelPrice"), v.fuelPriceUnit);
  const totalCost = fuelLiters * price;
  const perKm = totalCost / distanceKm;
  const perMile = perKm * KM_PER_MILE;
  return {
    errors: {},
    results: [
      { label: "Fuel economy (US MPG)", value: numberValue(converted.mpgUs, 2), primary: true },
      { label: "Fuel consumption (L/100 km)", value: numberValue(l100, 2), primary: true },
      { label: "Fuel economy (imperial MPG)", value: numberValue(converted.mpgImp, 2) },
      { label: "Fuel economy (km/L)", value: numberValue(converted.kmplValue, 2) },
      { label: "Fuel used (liters)", value: numberValue(fuelLiters, 2) },
      { label: "Fuel used (US gallons)", value: numberValue(fuelLiters / US_GALLON_LITERS, 3) },
      { label: "Total fuel cost", value: money(totalCost) },
      { label: "Cost per mile", value: money(perMile, 4) },
      { label: "Cost per kilometer", value: money(perKm, 4) },
    ],
    table: { caption: "Equivalent economy units", columns: ["Unit", "Value", "Meaning"], rows: [
      { label: "US MPG", values: [numberValue(converted.mpgUs, 2), text("miles per US gallon")] },
      { label: "Imperial MPG", values: [numberValue(converted.mpgImp, 2), text("miles per imperial gallon")] },
      { label: "L/100 km", values: [numberValue(l100, 2), text("liters used per 100 km")] },
      { label: "km/L", values: [numberValue(converted.kmplValue, 2), text("kilometers per liter")] },
    ] },
    note: "A US gallon is 3.785411784 L and an imperial gallon is 4.54609 L. For the least noisy result, measure full-tank to full-tank over several hundred miles or kilometers.",
  };
}

function fuelNeededLiters(distanceKmValue: number, economy: number, economyUnit: unknown): number {
  return (distanceKmValue / 100) * litersPer100km(economy, economyUnit);
}

export function calculateFuelCost(v: ParsedInputValues): CalculationResult {
  const oneWayKm = km(num(v, "distance"), v.distanceUnit);
  const tripKm = oneWayKm * (v.roundTrip === "yes" ? 2 : 1);
  const economy = num(v, "economy");
  const price = pricePerLiter(num(v, "fuelPrice"), v.fuelPriceUnit);
  const passengers = Math.max(1, num(v, "passengers"));
  const tripsPerYear = num(v, "tripsPerYear");
  if (!positive(tripKm)) return invalid({ distance: "Enter a valid trip distance." });
  const l100 = litersPer100km(economy, v.economyUnit);
  if (!positive(l100)) return invalid({ economy: "Enter fuel economy above zero." });
  const fuel = fuelNeededLiters(tripKm, economy, v.economyUnit);
  const fuelCost = fuel * price;
  const other = num(v, "tolls") + num(v, "parking");
  const total = fuelCost + other;
  const annual = total * tripsPerYear;
  return {
    errors: {},
    results: [
      { label: "Total trip cost", value: money(total), primary: true },
      { label: "Fuel cost", value: money(fuelCost), primary: true },
      { label: "Cost per passenger", value: money(total / passengers) },
      { label: "Annual cost at entered frequency", value: money(annual) },
      { label: "Fuel needed (liters)", value: numberValue(fuel, 2) },
      { label: "Fuel needed (US gallons)", value: numberValue(fuel / US_GALLON_LITERS, 2) },
      { label: "Fuel needed (imperial gallons)", value: numberValue(fuel / IMPERIAL_GALLON_LITERS, 2) },
      { label: "Cost per mile", value: money(total / miles(tripKm), 4) },
      { label: "Cost per kilometer", value: money(total / tripKm, 4) },
    ],
    chart: { title: "Trip cost composition", bars: [{ label: "Fuel", value: fuelCost, display: money(fuelCost) }, { label: "Tolls and parking", value: other, display: money(other) }] },
    table: { caption: "Fuel economy scenarios", columns: ["Scenario", "Fuel used", "Fuel cost", "Total trip"], rows: [-15, 0, 15].map((delta) => {
      const adjustedL100 = l100 * (1 + delta / 100);
      const f = (tripKm / 100) * adjustedL100;
      const fc = f * price;
      return { label: delta === 0 ? "Entered economy" : `${Math.abs(delta)}% ${delta > 0 ? "worse" : "better"}`, values: [numberValue(f, 2), money(fc), money(fc + other)] };
    }) },
    note: "Traffic, speed, weather, load, terrain, idling, air conditioning and vehicle condition can change real fuel use. Tolls and parking are entered once per trip, not per passenger.",
  };
}

function annualEnergyCost(v: ParsedInputValues, annualKm: number): { cost: number; energyText: string } {
  if (v.vehicleType === "electric") {
    const consumption = kwhPer100km(num(v, "evEfficiency"), v.evEfficiencyUnit);
    const chargingEfficiency = num(v, "chargingEfficiencyPct") / 100;
    const kwhWall = (annualKm / 100) * (consumption / chargingEfficiency);
    return { cost: kwhWall * num(v, "electricityPrice"), energyText: `${Math.round(kwhWall)} kWh from the wall` };
  }
  const fuel = fuelNeededLiters(annualKm, num(v, "fuelEconomy"), v.economyUnit);
  return { cost: fuel * pricePerLiter(num(v, "fuelPrice"), v.fuelPriceUnit), energyText: `${Math.round(fuel)} L of fuel` };
}

export function calculateCarOwnershipCost(v: ParsedInputValues): CalculationResult {
  const price = num(v, "purchasePrice");
  const years = num(v, "ownershipYears");
  const annualKm = km(num(v, "annualDistance"), v.distanceUnit);
  if (!positive(price) || !positive(years) || !positive(annualKm)) return invalid({ purchasePrice: "Price, ownership duration and annual distance must be above zero." });
  const principal = Math.max(0, price - num(v, "downPayment"));
  const months = Math.round(num(v, "loanTermMonths"));
  const payment = principal > 0 && months > 0 ? levelPayment(principal, num(v, "loanAprPct") / 1200, months) : 0;
  const schedule = principal > 0 && payment > 0 ? amortize(principal, num(v, "loanAprPct") / 1200, payment) ?? [] : [];
  const ownershipMonths = Math.min(schedule.length, Math.round(years * 12));
  const financeInterest = sum(schedule.slice(0, ownershipMonths), (row) => row.interest);
  const depreciationRate = num(v, "depreciationPct") / 100;
  const endValue = price * (1 - depreciationRate) ** years;
  const depreciation = price - endValue;
  if (v.vehicleType === "electric") {
    if (!positive(kwhPer100km(num(v, "evEfficiency"), v.evEfficiencyUnit)) || !positive(num(v, "chargingEfficiencyPct"))) return invalid({ evEfficiency: "Enter EV efficiency and charging efficiency above zero." });
  } else if (!positive(litersPer100km(num(v, "fuelEconomy"), v.economyUnit))) {
    return invalid({ fuelEconomy: "Enter fuel economy above zero." });
  }
  const energy = annualEnergyCost(v, annualKm);
  if (!Number.isFinite(energy.cost)) return invalid({ annualDistance: "Enter valid vehicle energy inputs." });
  const energyCost = energy.cost * years;
  const insurance = num(v, "insuranceYearly") * years;
  const maintenance = num(v, "maintenanceYearly") * years;
  const registration = num(v, "registrationYearly") * years;
  const total = depreciation + financeInterest + energyCost + insurance + maintenance + registration;
  const totalKm = annualKm * years;
  const breakdown = [
    ["Depreciation", depreciation],
    ["Financing interest", financeInterest],
    [v.vehicleType === "electric" ? "Electricity" : "Fuel", energyCost],
    ["Insurance", insurance],
    ["Maintenance", maintenance],
    ["Registration and taxes", registration],
  ] as const;
  return {
    errors: {},
    results: [
      { label: `Total cost over ${years} years`, value: money(total), primary: true },
      { label: "Cost per year", value: money(total / years), primary: true },
      { label: "Cost per mile", value: money(total / miles(totalKm), 4) },
      { label: "Cost per kilometer", value: money(total / totalKm, 4) },
      { label: "Estimated end value", value: money(endValue) },
      { label: "Depreciation loss", value: money(depreciation) },
      { label: "Financing interest during ownership", value: money(financeInterest) },
      { label: "Annual energy use", value: text(energy.energyText) },
    ],
    chart: { title: "Ownership cost breakdown", bars: breakdown.map(([label, value]) => ({ label, value, display: money(value) })) },
    table: { caption: "Cost categories", columns: ["Category", "Total", "Per year", "Share"], rows: breakdown.map(([label, value]) => ({ label, values: [money(value), money(value / years), percent(total > 0 ? (value / total) * 100 : 0, 1)] })) },
    schedules: [{ caption: "Value projection", columns: ["Year", "Estimated value", "Depreciation loss"], rows: Array.from({ length: Math.ceil(years) }, (_, i) => {
      const year = i + 1;
      const value = price * (1 - depreciationRate) ** year;
      return { label: `Year ${year}`, values: [money(value), money(price - value)] };
    }) }],
    note: "This treats depreciation as the vehicle cost and financing as the cost of borrowing; the down payment itself is not an additional cost. Insurance, taxes, maintenance, resale value and energy prices are user assumptions, not market data.",
  };
}

export function calculateCarLoan(v: ParsedInputValues): CalculationResult {
  const price = num(v, "vehiclePrice");
  const down = num(v, "downPayment");
  const trade = num(v, "tradeInValue");
  const owed = num(v, "tradeInOwed");
  const fees = num(v, "fees");
  const months = Math.round(num(v, "termMonths"));
  if (!positive(price) || months < 1) return invalid({ vehiclePrice: "Enter a vehicle price and term." });
  const taxableBase = Math.max(0, price - (v.tradeCredit === "yes" ? trade : 0));
  const tax = (taxableBase * num(v, "salesTaxPct")) / 100;
  const negativeEquity = Math.max(0, owed - trade);
  const netVehicle = price - trade + owed;
  const rolled = v.rollFees === "yes" ? tax + fees : 0;
  const loan = netVehicle - down + rolled;
  if (!positive(loan)) return invalid({ downPayment: "The financed amount must be above zero." });
  const rate = num(v, "aprPct") / 1200;
  const payment = levelPayment(loan, rate, months);
  const rows = amortize(loan, rate, payment) ?? [];
  const interest = sum(rows, (row) => row.interest);
  const upfront = down + (v.rollFees === "yes" ? 0 : tax + fees);
  const totalCost = price + tax + fees + interest + negativeEquity;
  const firstYearValue = price * (1 - num(v, "firstYearDepreciationPct") / 100);
  const balanceAfter12 = rows[Math.min(11, rows.length - 1)]?.balance ?? 0;
  const compare = [36, 48, 60, 72, 84].map((term) => {
    const p = levelPayment(loan, rate, term);
    return { label: `${term} months`, values: [money(p), money(p * term - loan), money(p * term)] };
  });
  return {
    errors: {},
    results: [
      { label: "Monthly payment", value: money(payment), primary: true },
      { label: "Amount financed", value: money(loan), primary: true },
      { label: "Total interest", value: money(interest) },
      { label: "Total cost of vehicle and borrowing", value: money(totalCost) },
      { label: "Due upfront", value: money(upfront) },
      { label: "Sales tax", value: money(tax) },
      { label: "Negative equity rolled in", value: money(negativeEquity) },
      { label: "Loan-to-value at purchase", value: percent((loan / price) * 100, 1) },
      { label: "Balance after 12 months", value: money(balanceAfter12) },
      { label: "Estimated value after 12 months", value: money(firstYearValue) },
      { label: "Equity after 12 months", value: money(firstYearValue - balanceAfter12), tone: firstYearValue >= balanceAfter12 ? "positive" : "negative" },
    ],
    chart: { title: "Loan cost composition", bars: [{ label: "Principal", value: loan, display: money(loan) }, { label: "Interest", value: interest, display: money(interest) }, { label: "Tax and fees", value: tax + fees, display: money(tax + fees) }] },
    table: { caption: "Term comparison", columns: ["Term", "Monthly payment", "Total interest", "Total payments"], rows: compare },
    schedules: [{ caption: "Yearly amortization", columns: ["Year", "Paid", "Interest", "Principal", "Balance"], rows: Array.from({ length: Math.ceil(rows.length / 12) }, (_, index) => {
      const slice = rows.slice(index * 12, index * 12 + 12);
      return { label: `Year ${index + 1}`, values: [money(sum(slice, (row) => row.payment)), money(sum(slice, (row) => row.interest)), money(sum(slice, (row) => row.principal)), money(slice.at(-1)!.balance)] };
    }) }, { caption: "Monthly amortization", columns: ["Month", "Payment", "Interest", "Principal", "Balance"], rows: rows.map((row) => ({ label: `Month ${row.month}`, values: [money(row.payment), money(row.interest), money(row.principal), money(row.balance)] })) }],
    note: "Vehicle-specific estimate: trade-in equity or negative equity, sales-tax credit choice, fees and first-year depreciation are explicit. Lender tax rules, rebates, add-ons, credit approval and payoff quotes control the real offer.",
  };
}

export function calculateCarLease(v: ParsedInputValues): CalculationResult {
  const msrp = num(v, "msrp");
  const selling = num(v, "sellingPrice");
  const residualPct = num(v, "residualPct") / 100;
  const moneyFactor = num(v, "moneyFactor");
  const months = Math.round(num(v, "termMonths"));
  const down = num(v, "downPayment");
  const acquisition = num(v, "acquisitionFee");
  const dealerFees = num(v, "dealerFees");
  if (!positive(msrp) || !positive(selling) || months < 1 || !nonNegative(moneyFactor)) return invalid({ msrp: "Enter valid MSRP, selling price, money factor and term." });
  const residual = msrp * residualPct;
  const feeTotal = acquisition + dealerFees;
  const capitalizedFees = v.feesInLease === "yes" ? feeTotal : 0;
  const grossCap = selling + capitalizedFees;
  const adjustedCap = Math.max(0, grossCap - down);
  if (!(residual >= 0 && residual <= adjustedCap)) return invalid({ residualPct: "The residual must not exceed the adjusted capitalized cost." });
  const depreciation = (adjustedCap - residual) / months;
  const rent = (adjustedCap + residual) * moneyFactor;
  const baseMonthly = depreciation + rent;
  const taxRate = num(v, "taxPct") / 100;
  const taxMonthly = v.taxMethod === "monthly" ? baseMonthly * taxRate : 0;
  const monthly = baseMonthly + taxMonthly;
  const upfrontTax = v.taxMethod === "upfront-payments" ? baseMonthly * months * taxRate : v.taxMethod === "selling-price" ? selling * taxRate : 0;
  const upfrontFees = v.feesInLease === "yes" ? 0 : feeTotal;
  const dueAtSigning = down + monthly + upfrontFees + upfrontTax;
  const totalPayments = monthly * months;
  const totalCost = down + totalPayments + upfrontFees + upfrontTax;
  return {
    errors: {},
    results: [
      { label: "Estimated monthly payment", value: money(monthly), primary: true },
      { label: "Total lease cost", value: money(totalCost), primary: true },
      { label: "Due at signing", value: money(dueAtSigning) },
      { label: "Monthly depreciation charge", value: money(depreciation) },
      { label: "Monthly rent charge", value: money(rent) },
      { label: "Residual value", value: money(residual) },
      { label: "Money-factor APR equivalent", value: percent(moneyFactor * 2400, 2) },
      { label: "Capitalized cost after down payment", value: money(adjustedCap) },
    ],
    chart: { title: "Monthly payment composition", bars: [{ label: "Depreciation", value: depreciation, display: money(depreciation) }, { label: "Rent charge", value: rent, display: money(rent) }, { label: "Monthly tax", value: taxMonthly, display: money(taxMonthly) }] },
    table: { caption: "Lease cost breakdown", columns: ["Item", "Amount", "Timing"], rows: [
      { label: "Down payment", values: [money(down), text("Signing")] },
      { label: "Monthly payments", values: [money(totalPayments), text(`${months} months`)] },
      { label: "Fees paid upfront", values: [money(upfrontFees), text("Signing")] },
      { label: "Upfront tax", values: [money(upfrontTax), text("Signing")] },
      { label: "Total", values: [money(totalCost), text("Full lease")] },
    ] },
    note: "Lease tax treatment differs substantially by jurisdiction. Choose the closest method and replace every fee, residual, incentive and tax figure with the lease worksheet. A down payment lowers payments but can be lost if the vehicle is stolen or totaled early.",
  };
}

export function calculateCarDepreciation(v: ParsedInputValues): CalculationResult {
  const price = num(v, "purchasePrice");
  const age = Math.max(0, num(v, "currentAge"));
  const projection = Math.max(1, num(v, "yearsProjected"));
  const first = num(v, "firstYearPct") / 100;
  const later = num(v, "laterYearPct") / 100;
  const currentInput = num(v, "currentValue");
  if (!positive(price)) return invalid({ purchasePrice: "Enter a purchase price above zero." });
  const depreciateForward = (startValue: number, startAge: number, years: number) => {
    const firstYearShare = Math.max(0, Math.min(years, 1 - startAge));
    const laterYears = Math.max(0, years - firstYearShare);
    return startValue * (1 - first) ** firstYearShare * (1 - later) ** laterYears;
  };
  const rateValueAtAge = (vehicleAge: number) => depreciateForward(price, 0, vehicleAge);
  const endAge = age + projection;
  const anchored = currentInput > 0;
  const currentValue = anchored ? currentInput : rateValueAtAge(age);
  const futureValue = anchored ? depreciateForward(currentInput, age, projection) : rateValueAtAge(endAge);
  const annualDistanceKm = km(num(v, "annualDistance"), v.distanceUnit);
  const loss = price - futureValue;
  const yearLabel = (year: number) => (Number.isInteger(year) ? String(year) : year.toFixed(1).replace(/\.0$/, ""));
  const pointAges = (end: number) => {
    const points = Array.from({ length: Math.floor(end) }, (_, index) => index + 1);
    if (end - points.length > 0.001) points.push(end);
    return points;
  };
  let previous = age > 0 || anchored ? currentValue : price;
  const rows = pointAges(projection).map((elapsed) => {
    const value = anchored ? depreciateForward(currentValue, age, elapsed) : rateValueAtAge(age + elapsed);
    const change = previous - value;
    previous = value;
    return { label: anchored ? `+${yearLabel(elapsed)} year${elapsed === 1 ? "" : "s"}` : `Vehicle age ${yearLabel(age + elapsed)}`, values: [money(change), money(value), percent((value / price) * 100, 1)] };
  });
  const chartValues = [{ label: age > 0 || anchored ? "Now" : "Purchase", value: currentValue }, ...rows.map((row) => ({ label: row.label, value: Number(row.values[1]!.value) }))].slice(0, 11);
  return {
    errors: {},
    results: [
      { label: `Estimated value after ${yearLabel(endAge)} years`, value: money(futureValue), primary: true },
      { label: "Total depreciation loss", value: money(loss), primary: true },
      { label: "Value retained", value: percent((futureValue / price) * 100, 1) },
      { label: "Estimated current value", value: money(currentValue) },
      { label: "First-year loss", value: money(price - rateValueAtAge(1)) },
      { label: "Average loss per year", value: money(endAge > 0 ? loss / endAge : null) },
      { label: "Depreciation per mile", value: annualDistanceKm > 0 && endAge > 0 ? money((loss / (annualDistanceKm * endAge)) * KM_PER_MILE, 4) : text("Not entered") },
      { label: "Depreciation per kilometer", value: annualDistanceKm > 0 && endAge > 0 ? money(loss / (annualDistanceKm * endAge), 4) : text("Not entered") },
    ],
    chart: { title: anchored ? "Projected value from today" : "Value by vehicle age", bars: chartValues.map((point) => ({ label: point.label, value: point.value, display: money(point.value) })) },
    table: { caption: anchored ? "Forward depreciation schedule" : "Annual depreciation schedule", columns: ["Point", "Loss since previous point", "End value", "Share of purchase price"], rows },
    note: anchored ? "The future projection starts from your entered current value and applies the editable later-years rate. It is not an appraisal; the rate-model history is not blended backward into that observed value." : "Uses the first-year and later annual rates you enter. Actual resale value depends on model, mileage, condition, accident history, incentives and the market when you sell.",
  };
}

function socDelta(v: ParsedInputValues): number | null {
  const battery = num(v, "batteryKwh");
  const start = num(v, "startPct");
  const target = num(v, "targetPct");
  if (!positive(battery) || target <= start) return null;
  return battery * ((target - start) / 100);
}

export function calculateEvChargingCost(v: ParsedInputValues): CalculationResult {
  const energy = socDelta(v);
  if (energy === null) return invalid({ targetPct: "Target charge must be higher than starting charge." });
  const efficiency = num(v, "chargingEfficiencyPct") / 100;
  if (!positive(efficiency)) return invalid({ chargingEfficiencyPct: "Charging efficiency must be above zero." });
  const wall = energy / efficiency;
  const home = wall * num(v, "homeRate");
  const publicCost = wall * num(v, "publicRate") + num(v, "sessionFee");
  const homeShare = num(v, "homeSharePct") / 100;
  const blended = home * homeShare + publicCost * (1 - homeShare);
  const consumption = kwhPer100km(num(v, "evEfficiency"), v.evEfficiencyUnit);
  if (!positive(consumption)) return invalid({ evEfficiency: "Enter vehicle efficiency above zero." });
  const distanceKm = (energy / consumption) * 100;
  const costPerKm = blended / distanceKm;
  return {
    errors: {},
    results: [
      { label: "Home charging cost", value: money(home), primary: true },
      { label: "Public charging cost", value: money(publicCost), primary: true },
      { label: "Blended session cost", value: money(blended) },
      { label: "Energy added to battery", value: numberValue(energy, 2) },
      { label: "Energy drawn from the wall", value: numberValue(wall, 2) },
      { label: "Estimated range added", value: numberValue(miles(distanceKm), 0) },
      { label: "Estimated range added (km)", value: numberValue(distanceKm, 0) },
      { label: "Cost per mile", value: money(costPerKm * KM_PER_MILE, 4) },
      { label: "Cost per kilometer", value: money(costPerKm, 4) },
    ],
    chart: { title: "Home versus public session cost", bars: [{ label: "Home", value: home, display: money(home) }, { label: "Public", value: publicCost, display: money(publicCost) }] },
    table: { caption: "Charging comparison", columns: ["Charging", "Energy from wall", "Price and fees", "Session cost", "Cost per 100 mi"], rows: [
      { label: "Home", values: [numberValue(wall, 2), money(num(v, "homeRate"), 4), money(home), money((home / distanceKm) * 100 * KM_PER_MILE)] },
      { label: "Public", values: [numberValue(wall, 2), money(num(v, "publicRate") + num(v, "sessionFee") / wall, 4), money(publicCost), money((publicCost / distanceKm) * 100 * KM_PER_MILE)] },
    ] },
    note: "The vehicle's onboard charger, battery state, temperature and charging-network pricing can change cost and speed. Public session, idle, parking and subscription fees must be entered manually when applicable.",
  };
}

export function calculateEvVsPetrolCost(v: ParsedInputValues): CalculationResult {
  const annualKm = km(num(v, "annualDistance"), v.distanceUnit);
  const evConsumption = kwhPer100km(num(v, "evEfficiency"), v.evEfficiencyUnit);
  const chargingEfficiency = num(v, "chargingEfficiencyPct") / 100;
  const fuelL100 = litersPer100km(num(v, "fuelEconomy"), v.economyUnit);
  if (!positive(annualKm) || !positive(evConsumption) || !positive(chargingEfficiency) || !positive(fuelL100)) return invalid({ annualDistance: "Enter valid distance, vehicle efficiency and charging efficiency." });
  const evKwhWall = (annualKm / 100) * (evConsumption / chargingEfficiency);
  const fuelLitersYear = (annualKm / 100) * fuelL100;
  const evEnergy = evKwhWall * num(v, "electricityRate");
  const fuelEnergy = fuelLitersYear * pricePerLiter(num(v, "fuelPrice"), v.fuelPriceUnit);
  const evAnnual = evEnergy + num(v, "evMaintenanceYearly");
  const iceAnnual = fuelEnergy + num(v, "fuelMaintenanceYearly");
  const annualSaving = iceAnnual - evAnnual;
  const premium = num(v, "priceDifference");
  const breakEvenYears = premium > 0 && annualSaving > 0 ? premium / annualSaving : premium <= 0 ? 0 : null;
  const breakEvenDistance = breakEvenYears === null ? null : breakEvenYears * annualKm;
  const rows = [1, 3, 5, 10].map((year) => ({ label: `${year} year${year === 1 ? "" : "s"}`, values: [money(evAnnual * year + premium), money(iceAnnual * year), money(iceAnnual * year - (evAnnual * year + premium))] }));
  return {
    errors: {},
    results: [
      { label: "Annual EV operating cost", value: money(evAnnual), primary: true },
      { label: "Annual petrol/diesel operating cost", value: money(iceAnnual), primary: true },
      { label: annualSaving >= 0 ? "Annual saving with EV" : "Annual extra cost with EV", value: money(Math.abs(annualSaving)), tone: annualSaving >= 0 ? "positive" : "negative" },
      { label: "Break-even period", value: breakEvenYears === null ? text("Never under these inputs") : numberValue(breakEvenYears, 2) },
      { label: "Break-even distance", value: breakEvenDistance === null ? text("Not applicable") : numberValue(v.distanceUnit === "mi" ? miles(breakEvenDistance) : breakEvenDistance, 0) },
      { label: "EV energy cost per mile", value: money((evEnergy / annualKm) * KM_PER_MILE, 4) },
      { label: "EV energy cost per kilometer", value: money(evEnergy / annualKm, 4) },
      { label: "Fuel cost per mile", value: money((fuelEnergy / annualKm) * KM_PER_MILE, 4) },
      { label: "Fuel cost per kilometer", value: money(fuelEnergy / annualKm, 4) },
      { label: "Annual wall electricity", value: numberValue(evKwhWall, 0) },
      { label: "Annual fuel use (liters)", value: numberValue(fuelLitersYear, 0) },
      { label: "Annual fuel use (US gallons)", value: numberValue(fuelLitersYear / US_GALLON_LITERS, 1) },
      { label: "Annual fuel use (imperial gallons)", value: numberValue(fuelLitersYear / IMPERIAL_GALLON_LITERS, 1) },
    ],
    chart: { title: "Annual operating cost", bars: [{ label: "EV", value: evAnnual, display: money(evAnnual) }, { label: "Petrol/diesel", value: iceAnnual, display: money(iceAnnual) }] },
    table: { caption: "Multi-year cost comparison", columns: ["Period", "EV including price difference", "Petrol/diesel", "EV saving"], rows },
    note: "Includes only energy, maintenance and the purchase-price difference entered. It excludes financing, insurance, taxes, incentives, depreciation, charger installation, resale value and future price changes unless you reflect them in the assumptions.",
  };
}

export function calculateEvChargingTime(v: ParsedInputValues): CalculationResult {
  const energy = socDelta(v);
  if (energy === null) return invalid({ targetPct: "Target charge must be higher than starting charge." });
  const charger = num(v, "chargerPowerKw");
  const vehicle = num(v, "vehicleLimitKw");
  const site = num(v, "siteLimitKw");
  const efficiency = num(v, "efficiencyPct") / 100;
  if (!positive(charger) || !positive(vehicle) || !positive(efficiency)) return invalid({ chargerPowerKw: "Charger, vehicle limit and efficiency must be valid positive values." });
  const limits = [charger, vehicle];
  if (site > 0) limits.push(site);
  const effective = Math.min(...limits);
  const limiting = effective === charger ? "Charger output" : effective === vehicle ? "Vehicle charging limit" : "Available site power";
  const wallEnergy = energy / efficiency;
  const hours = wallEnergy / effective;
  return {
    errors: {},
    results: [
      { label: "Estimated charging time", value: text(durationText(hours)), primary: true },
      { label: "Time in hours", value: numberValue(hours, 2), primary: true },
      { label: "Energy added to battery", value: numberValue(energy, 2) },
      { label: "Energy drawn from supply", value: numberValue(wallEnergy, 2) },
      { label: "Effective charging power", value: numberValue(effective, 2) },
      { label: "Limiting factor", value: text(limiting) },
      { label: "Average charge added per hour", value: percent((energy / hours) / num(v, "batteryKwh") * 100, 1) },
    ],
    chart: { title: "Power limits", bars: [{ label: "Charger", value: charger, display: numberValue(charger, 1) }, { label: "Vehicle", value: vehicle, display: numberValue(vehicle, 1) }, { label: "Effective", value: effective, display: numberValue(effective, 1) }] },
    table: { caption: "Charger comparison", columns: ["Charger power", "Effective power", "Estimated time"], rows: [3.7, 7.4, 11, 22, 50].map((power) => {
      const eff = Math.min(power, vehicle, ...(site > 0 ? [site] : []));
      return { label: `${power} kW`, values: [numberValue(eff, 1), text(durationText(wallEnergy / eff))] };
    }) },
    note: "Constant-power estimate. Real DC fast charging follows a vehicle-specific curve and often slows near high states of charge; cold batteries, preconditioning, shared stations, onboard chargers and supply limits can extend the time.",
  };
}

export function calculateEvRange(v: ParsedInputValues): CalculationResult {
  const battery = num(v, "batteryKwh");
  const current = num(v, "currentPct");
  const reserve = num(v, "reservePct");
  const adjustment = num(v, "conditionAdjustmentPct") / 100;
  if (!positive(battery)) return invalid({ batteryKwh: "Enter usable battery capacity above zero." });
  if (current <= reserve) return invalid({ reservePct: "Current charge must be higher than the reserve." });
  const baseConsumption = kwhPer100km(num(v, "efficiency"), v.efficiencyUnit);
  if (!positive(baseConsumption)) return invalid({ efficiency: "Enter vehicle efficiency above zero." });
  const consumption = baseConsumption * (1 + adjustment);
  const energy = battery * ((current - reserve) / 100);
  const rangeKm = (energy / consumption) * 100;
  const fullKm = (battery / consumption) * 100;
  return {
    errors: {},
    results: [
      { label: "Estimated range above reserve", value: numberValue(miles(rangeKm), 0), primary: true },
      { label: "Estimated range above reserve (km)", value: numberValue(rangeKm, 0), primary: true },
      { label: "Available driving energy", value: numberValue(energy, 2) },
      { label: "Reserve energy retained", value: numberValue(battery * (reserve / 100), 2) },
      { label: "Adjusted consumption", value: numberValue(consumption, 2) },
      { label: "Full-battery range at same consumption", value: numberValue(miles(fullKm), 0) },
      { label: "Full-battery range (km)", value: numberValue(fullKm, 0) },
    ],
    chart: { title: "Battery energy allocation", bars: [{ label: "Driving window", value: energy, display: numberValue(energy, 1) }, { label: "Reserve", value: battery * (reserve / 100), display: numberValue(battery * (reserve / 100), 1) }, { label: "Uncharged capacity", value: battery * ((100 - current) / 100), display: numberValue(battery * ((100 - current) / 100), 1) }] },
    table: { caption: "Consumption sensitivity", columns: ["Conditions", "Consumption", "Range above reserve"], rows: [-10, 0, 20].map((delta) => {
      const c = baseConsumption * (1 + (num(v, "conditionAdjustmentPct") + delta) / 100);
      return { label: delta === 0 ? "Entered conditions" : `${Math.abs(delta)}% ${delta > 0 ? "harder" : "easier"}`, values: [numberValue(c, 1), text(`${Math.round((energy / c) * 100)} km / ${Math.round(miles((energy / c) * 100))} mi`)] };
    }) },
    note: "Use battery-side driving consumption, not wall energy that includes charging losses. Speed, weather, heating, terrain, load, battery condition and vehicle behavior can change real range. This is not a route planner or a guarantee of reaching a charger.",
  };
}

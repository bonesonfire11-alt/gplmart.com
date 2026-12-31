import { describe, expect, it } from "vitest";
import { runCalculator } from "./calculations";
import { activeCalculatorCategories, calculators, getCalculatorById } from "./registry";
import type { CalculationResult, CalculatorId } from "./types";

function run(id: CalculatorId, overrides: Record<string, string> = {}): CalculationResult {
  const tool = getCalculatorById(id);
  const defaults = Object.fromEntries(tool.inputs.map((input) => [input.id, input.defaultValue]));
  return runCalculator(tool, { ...defaults, ...tool.exampleValues, ...overrides });
}

const get = (result: CalculationResult, label: string) => result.results.find((item) => item.label === label)?.value.value;
const numeric = (result: CalculationResult, label: string) => {
  const value = get(result, label);
  if (typeof value !== "number") throw new Error(`Missing numeric result ${label}`);
  return value;
};

describe("phase-five registry", () => {
  it("contains exactly 100 calculators and exposes only non-empty categories", () => {
    expect(calculators).toHaveLength(100);
    const active = activeCalculatorCategories();
    expect(active.every((category) => calculators.some((tool) => tool.category === category.slug))).toBe(true);
    expect(calculators.filter((tool) => tool.category === "energy")).toHaveLength(14);
    expect(calculators.filter((tool) => tool.category === "automotive")).toHaveLength(10);
    expect(calculators.filter((tool) => tool.category === "technology")).toHaveLength(1);
  });
});

describe("phase-five input boundaries", () => {
  it("never throws or emits non-finite output for zero, negative, decimal and large scalar inputs", () => {
    const phaseFive = calculators.filter((tool) => ["energy", "automotive", "technology"].includes(tool.category));
    for (const tool of phaseFive) {
      const defaults = Object.fromEntries(tool.inputs.map((input) => [input.id, input.defaultValue]));
      for (const input of tool.inputs) {
        if (input.type !== "number") continue;
        for (const raw of ["0", "-1", "0.1", "999999999"]) {
          const result = runCalculator(tool, { ...defaults, ...tool.exampleValues, [input.id]: raw });
          expect(JSON.stringify(result), `${tool.id} ${input.id}=${raw}`).not.toMatch(/NaN|Infinity/);
        }
      }
    }
  });

  it("never throws or emits non-finite output for boundary values inside repeatable rows", () => {
    for (const id of ["electricity-bill", "appliance-cost-comparison", "standby-power-cost"] as const) {
      const tool = getCalculatorById(id);
      const defaults = Object.fromEntries(tool.inputs.map((input) => [input.id, input.defaultValue]));
      const rowsInput = tool.inputs.find((input) => input.type === "rows");
      if (!rowsInput || rowsInput.type !== "rows") throw new Error(`${id} rows input missing`);
      const rows = JSON.parse(rowsInput.defaultValue) as Record<string, string>[];
      for (const column of rowsInput.columns.filter((item) => item.type === "number")) {
        for (const raw of ["0", "-1", "0.1", "999999"]) {
          const mutated = rows.map((row, index) => (index === 0 ? { ...row, [column.id]: raw } : row));
          const result = runCalculator(tool, { ...defaults, ...tool.exampleValues, [rowsInput.id]: JSON.stringify(mutated) });
          expect(JSON.stringify(result), `${id} ${column.id}=${raw}`).not.toMatch(/NaN|Infinity/);
        }
      }
    }
  });
});

describe("electricity and energy formulas", () => {
  it("aggregates an electricity bill with fixed charges and taxes", () => {
    const result = run("electricity-bill");
    expect(result.errors).toEqual({});
    expect(numeric(result, "Estimated monthly bill")).toBeCloseTo(35.7296, 3);
    expect(numeric(result, "Estimated annual cost")).toBeCloseTo(428.7557, 2);
    expect(numeric(result, "Monthly consumption")).toBeCloseTo(133.4902, 2);
    expect(result.table?.rows).toHaveLength(3);
  });

  it("converts power and time into kWh without confusing power and energy", () => {
    const result = run("kwh-consumption");
    expect(numeric(result, "Energy over 30 days")).toBeCloseTo(225, 6);
    expect(numeric(result, "Monthly equivalent")).toBeCloseTo(228.28125, 4);
    expect(numeric(result, "Cost for the period")).toBeCloseTo(40.5, 6);
    const amps = run("kwh-consumption", { inputMode: "amps", amps: "10", volts: "120", powerFactorPct: "80" });
    expect(numeric(amps, "Average power")).toBeCloseTo(0.96, 6);
  });

  it("separates rated HVAC power from duty-cycle average consumption", () => {
    const ac = run("ac-electricity-cost");
    expect(numeric(ac, "Rated input power")).toBeCloseTo(3.5, 6);
    expect(numeric(ac, "Average power after duty cycle")).toBeCloseTo(2.45, 6);
    expect(numeric(ac, "Cost per active cooling month")).toBeCloseTo(107.3835, 3);
    const heater = run("heater-electricity-cost");
    expect(numeric(heater, "Cost per active heating month")).toBeCloseTo(39.447, 3);
    expect(numeric(heater, "Estimated annual heating cost")).toBeCloseTo(197.235, 3);
  });

  it("compares appliance ownership cost and efficient-model break-even", () => {
    const result = run("appliance-cost-comparison");
    expect(get(result, "Lowest lifetime cost")).toBe("Standard model");
    expect(numeric(result, "Savings over 10 years")).toBeCloseTo(92.212, 2);
    expect(numeric(result, "Break-even for Efficient model")).toBeCloseTo(15.844, 2);
  });

  it("prices time-of-use and flat tariffs on the same consumption", () => {
    const result = run("time-of-use-cost");
    expect(numeric(result, "Time-of-use monthly cost")).toBeCloseTo(128.2, 6);
    expect(numeric(result, "Flat-tariff monthly cost")).toBeCloseTo(118, 6);
    expect(numeric(result, "Extra monthly cost of time-of-use")).toBeCloseTo(10.2, 6);
    expect(run("time-of-use-cost", { peakKwh: "0", shoulderKwh: "0", offPeakKwh: "0" }).errors.peakKwh).toBeTruthy();
  });

  it("accumulates standby energy across multiple devices", () => {
    const result = run("standby-power-cost");
    expect(numeric(result, "Annual standby energy")).toBeCloseTo(198.56, 2);
    expect(numeric(result, "Annual standby cost")).toBeCloseTo(35.7408, 3);
    expect(numeric(result, "Continuous average draw")).toBeCloseTo(22.6667, 3);
  });

  it("models heat-pump COP, backup heat and hot water separately", () => {
    const result = run("heat-pump-operating-cost");
    expect(numeric(result, "Annual electricity use")).toBeCloseTo(4857.1429, 1);
    expect(numeric(result, "Annual operating cost")).toBeCloseTo(1024.2857, 2);
    expect(run("heat-pump-operating-cost", { scop: "0" }).errors.scop).toBeTruthy();
  });

  it("combines LED electricity savings and replacement-bulb costs", () => {
    const result = run("led-energy-savings");
    expect(numeric(result, "Annual energy savings")).toBeCloseTo(744.6, 1);
    expect(numeric(result, "Annual cost savings")).toBeCloseTo(134.028, 2);
    expect(numeric(result, "Payback on higher LED price")).toBeCloseTo(2.686, 2);
  });

  it("converts battery capacity and applies usable capacity and efficiency", () => {
    const result = run("battery-runtime");
    expect(numeric(result, "Runtime in hours")).toBeCloseTo(8.64, 6);
    expect(numeric(result, "Usable output energy")).toBeCloseTo(864, 6);
    expect(run("battery-runtime", { loadWatts: "0", idleWatts: "0" }).errors.loadWatts).toBeTruthy();
    expect(run("battery-runtime", { efficiencyPct: "0" }).errors.efficiencyPct).toBeTruthy();
  });

  it("interpolates generator fuel use and rejects impossible endpoints", () => {
    const result = run("generator-fuel-cost");
    expect(numeric(result, "Fuel per hour (gal)")).toBeCloseTo(0.65, 6);
    expect(numeric(result, "Total fuel needed (gal)")).toBeCloseTo(15.6, 6);
    expect(numeric(result, "Fuel cost per kWh generated")).toBeCloseTo(0.6067, 3);
    expect(run("generator-fuel-cost", { fullLoadFuel: "0.1", noLoadFuel: "0.2" }).errors.fullLoadFuel).toBeTruthy();
  });
});

describe("solar and portable power formulas", () => {
  it("builds a solar cumulative cash schedule with degradation", () => {
    const result = run("solar-payback");
    expect(numeric(result, "First-year net savings")).toBeCloseTo(930, 6);
    expect(result.schedules?.[0]?.rows).toHaveLength(25);
    expect(result.results.every((item) => item.value.value !== Number.NaN)).toBe(true);
  });

  it("rounds solar panels up after loss adjustment", () => {
    const result = run("solar-panel-sizing");
    expect(numeric(result, "Estimated panel count")).toBe(15);
    expect(numeric(result, "Required DC system size")).toBeCloseTo(6.1602, 3);
    expect(numeric(result, "Roof area needed (ft²)")).toBeCloseTo(330, 1);
    expect(run("solar-panel-sizing", { systemLossPct: "100" }).errors.systemLossPct).toBeTruthy();
  });

  it("sizes battery bank energy from autonomy, usable depth and efficiency", () => {
    const result = run("solar-battery-capacity");
    expect(numeric(result, "Required nominal battery capacity")).toBeCloseTo(15.7895, 3);
    expect(numeric(result, "Battery bank capacity")).toBeCloseTo(328.947, 0);
    expect(numeric(result, "Batteries of 5 kWh each")).toBe(4);
  });

  it("converts power bank mAh to Wh and applies usable capacity and losses", () => {
    const result = run("power-bank-capacity");
    expect(numeric(result, "Power bank energy")).toBeCloseTo(74, 6);
    expect(numeric(result, "Estimated full device charges")).toBeCloseTo(3.244, 2);
    expect(numeric(result, "Bank energy needed for 3 charges")).toBeCloseTo(68.444, 2);
    const whInput = run("power-bank-capacity", { bankCapacity: "74", bankUnit: "wh" });
    expect(numeric(whInput, "Power bank energy")).toBeCloseTo(74, 6);
  });
});

describe("automotive formulas and conversions", () => {
  it("keeps US and imperial gallons distinct in fuel economy", () => {
    const result = run("fuel-economy");
    expect(numeric(result, "Fuel economy (US MPG)")).toBeCloseTo(32, 6);
    expect(numeric(result, "Fuel consumption (L/100 km)")).toBeCloseTo(7.3505, 3);
    expect(numeric(result, "Fuel economy (imperial MPG)")).toBeCloseTo(38.433, 2);
    expect(numeric(result, "Cost per mile")).toBeCloseTo(0.109375, 5);
  });

  it("calculates round-trip fuel, passenger and repeated-trip cost", () => {
    const result = run("fuel-cost");
    expect(numeric(result, "Total trip cost")).toBeCloseTo(88.3333, 2);
    expect(numeric(result, "Cost per passenger")).toBeCloseTo(44.1667, 2);
    expect(numeric(result, "Annual cost at entered frequency")).toBeCloseTo(1060, 0);
    expect(numeric(result, "Fuel needed (US gallons)")).toBeCloseTo(16.6667, 3);
  });

  it("recalculates ownership cost when the visible vehicle-energy inputs change", () => {
    const petrol = run("car-ownership-cost");
    expect(petrol.errors).toEqual({});
    expect(String(get(petrol, "Annual energy use"))).toMatch(/fuel/);
    const electric = run("car-ownership-cost", { vehicleType: "electric" });
    expect(electric.errors).toEqual({});
    expect(String(get(electric, "Annual energy use"))).toMatch(/kWh from the wall/);
    expect(run("car-ownership-cost", { vehicleType: "electric", evEfficiency: "0" }).errors.evEfficiency).toBeTruthy();
    expect(run("car-ownership-cost", { fuelEconomy: "0" }).errors.fuelEconomy).toBeTruthy();
  });

  it("accounts for negative equity and financed tax in a vehicle loan", () => {
    const result = run("car-loan");
    expect(numeric(result, "Amount financed")).toBeCloseTo(34340, 2);
    expect(numeric(result, "Monthly payment")).toBeCloseTo(671.9015, 2);
    expect(numeric(result, "Total interest")).toBeCloseTo(5974.0918, 2);
    expect(numeric(result, "Negative equity rolled in")).toBe(1000);
    expect(result.schedules?.[1]?.rows.at(-1)?.values[3]?.value).toBeCloseTo(0, 2);
  });

  it("splits lease depreciation and rent charge", () => {
    const result = run("car-lease");
    expect(numeric(result, "Monthly depreciation charge")).toBeCloseTo(421.9444, 2);
    expect(numeric(result, "Monthly rent charge")).toBeCloseTo(147.975, 2);
    expect(numeric(result, "Estimated monthly payment")).toBeCloseTo(609.813, 2);
    expect(numeric(result, "Money-factor APR equivalent")).toBeCloseTo(6, 6);
  });

  it("projects depreciation with separate first-year and later rates", () => {
    const result = run("car-depreciation");
    expect(numeric(result, "Estimated value after 5 years")).toBeCloseTo(16791.4701, 1);
    expect(numeric(result, "Total depreciation loss")).toBeCloseTo(18208.5299, 1);
    expect(numeric(result, "First-year loss")).toBeCloseTo(7000, 6);
    const anchored = run("car-depreciation", { currentAge: "2", currentValue: "20000", yearsProjected: "3" });
    expect(numeric(anchored, "Estimated current value")).toBeCloseTo(20000, 6);
    expect(numeric(anchored, "Estimated value after 5 years")).toBeCloseTo(20000 * 0.88 ** 3, 2);
  });

  it("prices EV charging from wall energy rather than battery energy alone", () => {
    const result = run("ev-charging-cost");
    expect(numeric(result, "Energy added to battery")).toBeCloseTo(45, 6);
    expect(numeric(result, "Energy drawn from the wall")).toBeCloseTo(50, 6);
    expect(numeric(result, "Home charging cost")).toBeCloseTo(8, 6);
    expect(numeric(result, "Public charging cost")).toBeCloseTo(22.5, 6);
    expect(run("ev-charging-cost", { targetPct: "20", startPct: "80" }).errors.targetPct).toBeTruthy();
  });

  it("compares EV and combustion operating cost with correct unit conversion", () => {
    const result = run("ev-vs-petrol-cost");
    expect(numeric(result, "Annual EV operating cost")).toBeCloseTo(1009.5238, 2);
    expect(numeric(result, "Annual petrol/diesel operating cost")).toBeCloseTo(2200, 6);
    expect(numeric(result, "Annual saving with EV")).toBeCloseTo(1190.4762, 2);
    expect(numeric(result, "Break-even period")).toBeCloseTo(6.72, 2);
    const cheaperEv = run("ev-vs-petrol-cost", { priceDifference: "-1000" });
    expect(cheaperEv.errors).toEqual({});
    expect(numeric(cheaperEv, "Break-even period")).toBe(0);
  });

  it("uses the lowest EV charging power limit", () => {
    const result = run("ev-charging-time");
    expect(get(result, "Estimated charging time")).toBe("20m");
    expect(get(result, "Limiting factor")).toBe("Charger output");
    const siteLimited = run("ev-charging-time", { siteLimitKw: "50" });
    expect(get(siteLimited, "Limiting factor")).toBe("Available site power");
    expect(numeric(siteLimited, "Effective charging power")).toBe(50);
  });

  it("estimates EV range above reserve using battery-side consumption", () => {
    const result = run("ev-range");
    expect(numeric(result, "Estimated range above reserve")).toBeCloseTo(183.75, 1);
    expect(numeric(result, "Estimated range above reserve (km)")).toBeCloseTo(295.72, 1);
    expect(run("ev-range", { currentPct: "10", reservePct: "10" }).errors.reservePct).toBeTruthy();
  });
});

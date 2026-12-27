import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { calculateBreakEven, calculateMarkup, calculatePercentage, calculateProfitMargin, calculateRoas, parseCalculatorInputs, runCalculator } from "./calculations";
import { breakEvenCalculator } from "./calculators/break-even";
import { markupCalculator } from "./calculators/markup";
import { percentageCalculator } from "./calculators/percentage";
import { profitMarginCalculator } from "./calculators/profit-margin";
import { roasCalculator } from "./calculators/roas";
import { validateCalculatorRegistry, getCalculatorById, calculators } from "./registry";
import { calculatorIdsForArticle } from "./article-links";
import { convertMeasurement, measurementUnitGroups } from "./units";
import { formatPlainNumber, formatResultValue } from "./format";
import type { CalculationResult, CalculatorRuntimeDefinition } from "./types";

function numeric(result: CalculationResult, label: string): number {
  const item = result.results.find((candidate) => candidate.label === label);
  if (!item || typeof item.value.value !== "number") throw new Error(`Missing numeric result: ${label}`);
  return item.value.value;
}

describe("profit margin calculator", () => {
  it("calculates profit, margin, markup and cost share", () => {
    const result = calculateProfitMargin({ revenue: 1200, cost: 750 });
    expect(numeric(result, "Gross profit")).toBeCloseTo(450);
    expect(numeric(result, "Profit margin")).toBeCloseTo(37.5);
    expect(numeric(result, "Markup")).toBeCloseTo(60);
    expect(numeric(result, "Cost share of revenue")).toBeCloseTo(62.5);
  });

  it("supports a loss without confusing margin and markup", () => {
    const result = calculateProfitMargin({ revenue: 100, cost: 120 });
    expect(numeric(result, "Gross profit")).toBeCloseTo(-20);
    expect(numeric(result, "Profit margin")).toBeCloseTo(-20);
    expect(numeric(result, "Markup")).toBeCloseTo(-16.6667, 3);
  });

  it("rejects zero revenue and reports undefined markup at zero cost", () => {
    expect(calculateProfitMargin({ revenue: 0, cost: 10 }).errors.revenue).toMatch(/greater than zero/);
    const zeroCost = calculateProfitMargin({ revenue: 100, cost: 0 });
    expect(numeric(zeroCost, "Profit margin")).toBe(100);
    expect(zeroCost.results.find((item) => item.label === "Markup")?.value.value).toBeNull();
  });

  it("rejects malformed numeric input through the shared parser", () => {
    const result = runCalculator(profitMarginCalculator, { currency: "USD", revenue: "abc", cost: "10" });
    expect(result.errors.revenue).toMatch(/valid number/);
  });
});

describe("markup calculator", () => {
  it("calculates selling price from cost and markup", () => {
    const result = calculateMarkup({ mode: "price", cost: 50, markupPct: 40 });
    expect(numeric(result, "Selling price")).toBeCloseTo(70);
    expect(numeric(result, "Gross profit per unit")).toBeCloseTo(20);
    expect(numeric(result, "Equivalent profit margin")).toBeCloseTo(28.5714, 3);
  });

  it("reverse-calculates markup from cost and selling price", () => {
    const result = calculateMarkup({ mode: "markup", cost: 50, price: 70 });
    expect(numeric(result, "Markup")).toBeCloseTo(40);
    expect(numeric(result, "Gross profit per unit")).toBeCloseTo(20);
  });

  it("handles discounted prices and zero-cost edge cases", () => {
    const loss = calculateMarkup({ mode: "markup", cost: 50, price: 40 });
    expect(numeric(loss, "Markup")).toBeCloseTo(-20);
    expect(calculateMarkup({ mode: "markup", cost: 0, price: 40 }).errors.cost).toMatch(/greater than zero/);
  });

  it("ignores inputs hidden by the selected mode", () => {
    const result = runCalculator(markupCalculator, {
      mode: "markup",
      currency: "USD",
      cost: "50",
      markupPct: "not-a-number",
      price: "70",
    });
    expect(result.errors.markupPct).toBeUndefined();
    expect(numeric(result, "Markup")).toBeCloseTo(40);
  });
});

describe("ROAS calculator", () => {
  it("keeps revenue ROAS separate from profit metrics", () => {
    const result = calculateRoas({ adRevenue: 5000, adSpend: 1000, grossProfitBeforeAds: 2000 });
    expect(numeric(result, "ROAS")).toBeCloseTo(5);
    expect(numeric(result, "Profit after ad spend")).toBeCloseTo(1000);
    expect(numeric(result, "Profit-on-ad-spend ratio")).toBeCloseTo(2);
  });

  it("works without the optional gross profit input", () => {
    const result = runCalculator(roasCalculator, { currency: "USD", adRevenue: "4000", adSpend: "1000", grossProfitBeforeAds: "" });
    expect(result.errors).toEqual({});
    expect(result.results.some((item) => item.label === "Profit after ad spend")).toBe(false);
    expect(numeric(result, "ROAS")).toBeCloseTo(4);
  });

  it("accepts negative gross profit because pre-ad unit economics can already be loss-making", () => {
    const result = runCalculator(roasCalculator, { currency: "USD", adRevenue: "500", adSpend: "1000", grossProfitBeforeAds: "-100" });
    expect(result.errors).toEqual({});
    expect(numeric(result, "Profit after ad spend")).toBeCloseTo(-1100);
  });

  it("rejects zero ad spend instead of returning infinity", () => {
    expect(calculateRoas({ adRevenue: 100, adSpend: 0 }).errors.adSpend).toMatch(/greater than zero/);
  });
});

describe("break-even calculator", () => {
  it("calculates exact units, whole units, revenue and contribution margin", () => {
    const result = calculateBreakEven({ fixedCosts: 3000, unitPrice: 80, variableCost: 45 });
    expect(numeric(result, "Break-even units")).toBeCloseTo(85.7143, 3);
    expect(numeric(result, "Whole units to sell")).toBe(86);
    expect(numeric(result, "Break-even revenue")).toBeCloseTo(6857.1429, 3);
    expect(numeric(result, "Contribution margin per unit")).toBeCloseTo(35);
    expect(numeric(result, "Contribution margin ratio")).toBeCloseTo(43.75);
  });

  it("rejects non-positive contribution margin", () => {
    expect(calculateBreakEven({ fixedCosts: 1000, unitPrice: 40, variableCost: 40 }).errors.unitPrice).toMatch(/higher than variable cost/);
    expect(calculateBreakEven({ fixedCosts: 1000, unitPrice: 35, variableCost: 40 }).errors.unitPrice).toMatch(/higher than variable cost/);
  });

  it("includes a scenario table with positive and negative profit outcomes", () => {
    const result = runCalculator(breakEvenCalculator, { currency: "USD", fixedCosts: "3000", unitPrice: "80", variableCost: "45" });
    expect(result.table?.rows.length).toBeGreaterThan(3);
    expect(result.table?.rows.some((row) => Number(row.values[1]?.value) < 0)).toBe(true);
    expect(result.table?.rows.some((row) => Number(row.values[1]?.value) > 0)).toBe(true);
  });
});

describe("percentage calculator", () => {
  it("calculates a percentage of a number", () => {
    const result = calculatePercentage({ mode: "percent-of", percentage: 15, base: 200 });
    expect(numeric(result, "Answer")).toBeCloseTo(30);
  });

  it("calculates what percent a part is of a whole", () => {
    const result = calculatePercentage({ mode: "what-percent", part: 30, whole: 200 });
    expect(numeric(result, "Answer")).toBeCloseTo(15);
    expect(calculatePercentage({ mode: "what-percent", part: 30, whole: 0 }).errors.whole).toMatch(/cannot be zero/);
  });

  it("calculates percentage increase and decrease", () => {
    const increase = calculatePercentage({ mode: "percent-change", initial: 80, final: 100 });
    expect(numeric(increase, "Percentage increase")).toBeCloseTo(25);
    const decrease = calculatePercentage({ mode: "percent-change", initial: 100, final: 80 });
    expect(numeric(decrease, "Percentage decrease")).toBeCloseTo(20);
    expect(calculatePercentage({ mode: "percent-change", initial: 0, final: 80 }).errors.initial).toMatch(/cannot be zero/);
  });

  it("parses all calculator modes through the shared engine", () => {
    const result = runCalculator(percentageCalculator, {
      mode: "what-percent",
      percentage: "bad-hidden-input",
      base: "",
      part: "30",
      whole: "200",
      initial: "",
      final: "",
    });
    expect(result.errors).toEqual({});
    expect(numeric(result, "Answer")).toBeCloseTo(15);
  });

  it("formats calculation text without floating-point artifacts", () => {
    const result = calculatePercentage({ mode: "percent-of", percentage: 33.3333333333, base: 0.3 });
    const calculation = result.results.find((item) => item.label === "Calculation")?.value.value;
    expect(String(calculation)).not.toMatch(/000000000|999999999/);
  });
});

describe("direct calculation guards", () => {
  it("returns field errors instead of NaN results when pure functions receive missing numbers", () => {
    expect(calculateProfitMargin({}).errors.revenue).toBeTruthy();
    expect(calculateMarkup({ mode: "price", cost: Number.NaN, markupPct: 10 }).errors.cost).toBeTruthy();
    expect(calculateRoas({ adRevenue: 100, adSpend: 10, grossProfitBeforeAds: Number.NaN }).errors.grossProfitBeforeAds).toBeTruthy();
    expect(calculateBreakEven({ fixedCosts: 100, unitPrice: 20, variableCost: Number.NaN }).errors.variableCost).toBeTruthy();
    expect(calculatePercentage({ mode: "percent-of", percentage: Number.NaN, base: 10 }).errors.percentage).toBeTruthy();
  });
});

describe("result formatting", () => {
  it("rounds floating-point artifacts for display without changing calculation precision", () => {
    expect(formatPlainNumber(0.30000000000000004, 2)).toBe("0.3");
    expect(formatResultValue({ kind: "currency", value: 0.19999999999999998, precision: 2 }, "USD")).toBe("$0.20");
  });

  it("renders undefined mathematical results as not applicable", () => {
    expect(formatResultValue({ kind: "percent", value: null }, "USD")).toBe("Not applicable");
    expect(formatResultValue({ kind: "number", value: Number.POSITIVE_INFINITY }, "USD")).toBe("Not applicable");
  });
});

describe("shared input types", () => {
  const definition: CalculatorRuntimeDefinition = {
    id: "percentage",
    title: "Input test fixture",
    exampleValues: {},
    inputs: [
      { id: "rate", type: "slider", label: "Rate", min: 0, max: 100, step: 5, defaultValue: "50" },
      { id: "start", type: "date", label: "Start date", min: "2026-01-01", max: "2026-12-31", defaultValue: "2026-06-15" },
      { id: "optionalNumber", type: "number", label: "Optional number", required: false, defaultValue: "" },
    ],
  };

  it("parses slider, date and optional numeric values", () => {
    const parsed = parseCalculatorInputs(definition, { rate: "55", start: "2026-06-15", optionalNumber: "" });
    expect(parsed.errors).toEqual({});
    expect(parsed.values).toEqual({ rate: 55, start: "2026-06-15", optionalNumber: undefined });
  });

  it("rejects out-of-range slider values and impossible dates", () => {
    const parsed = parseCalculatorInputs(definition, { rate: "101", start: "2026-02-30", optionalNumber: "" });
    expect(parsed.errors.rate).toMatch(/no more than 100/);
    expect(parsed.errors.start).toMatch(/valid date/);
  });
});

describe("measurement unit architecture", () => {
  it("converts between metric and imperial units through exact base-unit ratios", () => {
    const length = measurementUnitGroups.find((group) => group.dimension === "length");
    const weight = measurementUnitGroups.find((group) => group.dimension === "weight");
    expect(length && convertMeasurement(1, "ft", "in", length)).toBeCloseTo(12);
    expect(length && convertMeasurement(1, "mi", "km", length)).toBeCloseTo(1.609344);
    expect(weight && convertMeasurement(1, "lb", "kg", weight)).toBeCloseTo(0.45359237);
  });
});

describe("calculator registry", () => {
  it("contains unique routes and valid related-tool references", () => {
    expect(validateCalculatorRegistry()).toEqual([]);
  });

  it("uses unique indexable metadata across all calculator pages", () => {
    expect(new Set(calculators.map((tool) => tool.title)).size).toBe(calculators.length);
    expect(new Set(calculators.map((tool) => tool.h1)).size).toBe(calculators.length);
    expect(new Set(calculators.map((tool) => tool.description)).size).toBe(calculators.length);
    for (const tool of calculators) {
      expect(tool.title.length).toBeGreaterThan(0);
      expect(tool.description.length).toBeGreaterThan(0);
      expect(tool.content.length).toBeGreaterThan(0);
      expect(tool.faq.length).toBeGreaterThan(0);
      if (tool.rateVerification) expect(tool.references?.length ?? 0).toBeGreaterThan(0);
    }
  });

  it("article cross-links resolve to registered calculators", () => {
    for (const id of calculatorIdsForArticle("how-to-start-an-online-store-complete-guide")) {
      expect(getCalculatorById(id).id).toBe(id);
    }
  });

  it("related editorial links point at real existing articles", () => {
    for (const tool of calculators) {
      expect(tool.relatedArticles.length).toBeGreaterThan(0);
      for (const link of tool.relatedArticles.filter((item) => item.href.startsWith("/blog/"))) {
        const slug = link.href.replace(/^\/blog\//, "");
        expect(fs.existsSync(path.join(process.cwd(), "content", "articles", `${slug}.json`)), `${tool.id} links to missing article ${slug}`).toBe(true);
      }
    }
  });
});

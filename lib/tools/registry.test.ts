import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { calculationFunctionIds, runCalculator } from "./calculations";
import { calculators, calculatorUrl, recentlyAddedCalculators, validateCalculatorRegistry } from "./registry";

const unique = (items: string[]) => items.filter((item, index) => items.indexOf(item) !== index);

describe("calculator registry integrity", () => {
  it("has no duplicate ids, slugs, routes, titles, descriptions or primary keywords", () => {
    expect(validateCalculatorRegistry()).toEqual([]);
    expect(unique(calculators.map((tool) => tool.id))).toEqual([]);
    expect(unique(calculators.map((tool) => tool.slug))).toEqual([]);
    expect(unique(calculators.map(calculatorUrl))).toEqual([]);
    expect(unique(calculators.map((tool) => tool.title))).toEqual([]);
    expect(unique(calculators.map((tool) => tool.description))).toEqual([]);
    expect(unique(calculators.map((tool) => tool.keywords[0]!.toLowerCase()))).toEqual([]);
  });

  it("wires every calculator to a calculation function and a lazy runtime", () => {
    expect([...calculationFunctionIds].sort()).toEqual(calculators.map((tool) => tool.id).sort());
    const loader = fs.readFileSync(path.join(process.cwd(), "components/tools/runtime-loader.tsx"), "utf8");
    for (const tool of calculators) expect(loader, tool.id).toContain(`./runtimes/${tool.id}"`);
  });

  it("breaks equal added-date ties with the newest registry entries first", () => {
    expect(recentlyAddedCalculators()[0]?.id).toBe(calculators.at(-1)?.id);
  });

  it("links only to published articles and registered calculators", () => {
    const routes = new Set(calculators.map(calculatorUrl));
    for (const tool of calculators) {
      for (const link of tool.relatedArticles) {
        if (link.href.startsWith("/blog/")) expect(fs.existsSync(path.join(process.cwd(), "content/articles", `${link.href.slice(6)}.json`)), `${tool.id} ${link.href}`).toBe(true);
        if (link.href.startsWith("/tools/calculators/")) expect(routes.has(link.href), `${tool.id} ${link.href}`).toBe(true);
      }
    }
  });

  it("gives every calculator complete content and error-free defaults and examples", () => {
    for (const tool of calculators) {
      expect(tool.content.length, tool.id).toBeGreaterThanOrEqual(2);
      expect(tool.faq.length, tool.id).toBeGreaterThanOrEqual(2);
      expect(tool.relatedCalculators.length, tool.id).toBeGreaterThanOrEqual(2);
      expect(tool.workedExample.steps.length, tool.id).toBeGreaterThanOrEqual(2);
      expect((tool.references ?? []).length, tool.id).toBeGreaterThan(0);
      for (const reference of tool.references ?? []) expect(reference.href, `${tool.id} ${reference.label}`).toMatch(/^https:\/\//);
      const defaults = Object.fromEntries(tool.inputs.map((input) => [input.id, input.defaultValue]));
      for (const values of [defaults, { ...defaults, ...tool.exampleValues }]) {
        const result = runCalculator(tool, values);
        expect(result.errors, tool.id).toEqual({});
        expect(result.results.length, tool.id).toBeGreaterThan(0);
        expect(JSON.stringify(result), tool.id).not.toMatch(/NaN|Infinity/);
      }
    }
  });
});

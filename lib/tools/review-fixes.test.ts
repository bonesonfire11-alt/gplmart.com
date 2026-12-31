import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { bestCans } from "./calculation-functions/surfaces";
import { runCalculator } from "./calculations";
import { csvCell } from "./format";
import { calculators, getCalculatorById } from "./registry";

describe("release review regressions", () => {
  it("still buys cans when only a small size is enabled for a large job", () => {
    expect(bestCans(1000, [{ size: 0, price: 0 }, { size: 3.785, price: 45 }, { size: 0, price: 0 }])).toEqual([0, 265, 0]);
  });

  it("never shows 60 minutes in a duration", () => {
    const tool = getCalculatorById("time-duration");
    const result = runCalculator(tool, { ...tool.exampleValues, mode: "add", durations: JSON.stringify([{ sign: "add", hours: "0", minutes: "59.7" }]) });
    expect(result.results[0]!.value.value).toBe("1h 00m");
  });

  it("neutralizes spreadsheet formulas typed into labels", () => {
    expect(csvCell("=HYPERLINK(1)")).toBe(`"'=HYPERLINK(1)"`);
    expect(csvCell("-$5.00")).toBe(`"-$5.00"`);
  });

  it("scopes print rules to calculator pages", () => {
    const css = fs.readFileSync("app/globals.css", "utf8");
    expect(css.slice(css.indexOf("@media print"))).toContain("body:has([data-calculator])");
  });

  it("labels every non-zero default price in the estimators as illustrative", () => {
    for (const tool of calculators.filter((item) => item.inputs.some((input) => input.id === "system"))) {
      for (const input of tool.inputs) {
        if (input.type === "number" && /price|delivery/i.test(input.id) && Number(input.defaultValue) > 0) expect(input.help, `${tool.id} ${input.id}`).toMatch(/illustrative/i);
      }
    }
  });
});

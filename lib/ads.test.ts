import { describe, expect, it } from "vitest";
import { shouldLoadAdSense } from "./ads";

describe("AdSense route loading", () => {
  it("preserves advertising behavior on editorial and tool content", () => {
    expect(shouldLoadAdSense("/blog/example-article")).toBe(true);
    expect(shouldLoadAdSense("/reviews")).toBe(true);
    expect(shouldLoadAdSense("/tools/calculators/business/profit-margin")).toBe(true);
  });

  it("does not initialize advertising scripts on account, auth, checkout or payment routes", () => {
    for (const path of ["/login", "/signup", "/checkout", "/payment/success", "/account", "/access/products", "/auth/callback"]) {
      expect(shouldLoadAdSense(path), path).toBe(false);
    }
  });

  it("matches route prefixes without blocking similarly named public pages", () => {
    expect(shouldLoadAdSense("/authentication-guide")).toBe(true);
    expect(shouldLoadAdSense("/checkout-optimization")).toBe(true);
  });
});

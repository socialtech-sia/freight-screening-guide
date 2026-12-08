import { describe, expect, it } from "vitest";
import { explainScreening, isValidCode } from "@/lib/screening-engine";

describe("explainScreening", () => {
  it("blocks a route that ends in a high-risk country", () => {
    const r = explainScreening(["DE", "PL", "KG"]);
    expect(r.status).toBe("blocked");
    expect(r.legs.map((l) => l.status)).toEqual(["cleared", "cleared", "blocked"]);
  });
  it("asks to clarify when a transit hub is on the route", () => {
    expect(explainScreening(["NL", "TR", "FI"]).status).toBe("review");
  });
  it("clears an EU-only route", () => {
    expect(explainScreening(["LV", "FI"]).status).toBe("cleared");
  });
  it("accepts 8 or 10 digit codes only", () => {
    expect(isValidCode("8457 10 00 00")).toBe(true);
    expect(isValidCode("845")).toBe(false);
  });
});

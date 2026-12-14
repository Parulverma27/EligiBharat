import { describe, expect, it } from "vitest";
import { getCatalogStats, searchCatalog } from "@/lib/catalogSearch";

describe("catalogSearch (2,066-scheme directory)", () => {
  it("loads all 2,066 schemes with 80 verified checker schemes", () => {
    const stats = getCatalogStats();
    expect(stats.totalCatalogCount).toBe(2066);
    expect(stats.verifiedCount).toBe(80);
    expect(stats.states).toContain("Central");
    expect(stats.states).toContain("Meghalaya");
  });

  it("finds flagship schemes outside the 40 verified ones (e.g., PM Vishwakarma, PMAY)", () => {
    const res = searchCatalog({ q: "Vishwakarma", limit: 5 });
    expect(res.totalMatched).toBeGreaterThan(0);
    expect(res.items.some((i) => i.slug === "pmv")).toBe(true);
  });

  it("filters accurately by State/UT such as Meghalaya", () => {
    const res = searchCatalog({ state: "Meghalaya", limit: 10 });
    expect(res.totalMatched).toBeGreaterThan(0);
    expect(res.items.every((i) => i.state === "Meghalaya")).toBe(true);
  });
});

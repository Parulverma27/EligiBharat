import { describe, expect, it } from "vitest";
import { checkScheme } from "@/lib/checker";
import fixtures from "@/lib/fixtures/checker-parity.json";
import { SCHEMES_DATA } from "@/lib/schemesData";
import type { EligibilityStatus, UserProfile } from "@/types/scheme";

interface ParityFixture {
  case_id: string;
  split: string;
  slug: string;
  scope_state: string | null;
  profile: UserProfile;
  expected: {
    status: EligibilityStatus;
    passed: string[];
    failed: string[];
    missing: string[];
    caveats: string[];
  };
}

function normalizeFailedLine(line: string): string {
  return line.replace(/₹/g, "").replace(/(?<=\d),(?=\d)/g, "");
}

const schemeBySlug = new Map(SCHEMES_DATA.map((s) => [s.slug, s]));
const typedFixtures = fixtures as ParityFixture[];

describe("TypeScript checkScheme parity with Python checker (90 fixtures)", () => {
  it("loads all 90 parity fixtures", () => {
    expect(typedFixtures.length).toBe(90);
  });

  for (const fx of typedFixtures) {
    it(`${fx.case_id} (${fx.slug}) matches Python checker output`, () => {
      const scheme = schemeBySlug.get(fx.slug);
      expect(scheme, `Missing scheme ${fx.slug} in SCHEMES_DATA`).toBeDefined();
      if (!scheme) return;

      const actual = checkScheme(
        fx.profile,
        scheme.rules,
        fx.scope_state,
        true
      );

      expect(actual.status).toBe(fx.expected.status);
      expect(actual.missing).toEqual(fx.expected.missing);
      expect(actual.passed).toEqual(fx.expected.passed);
      expect(actual.caveats).toEqual(fx.expected.caveats);
      expect(actual.failed.map(normalizeFailedLine)).toEqual(
        fx.expected.failed.map(normalizeFailedLine)
      );
    });
  }
});

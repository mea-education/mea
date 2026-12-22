// @vitest-environment node
import { describe, expect, it } from "vitest";
import type { Catalog, University } from "@/features/catalog";
import { matchUniversities } from "./match";
import { ANY, type Answers } from "./questions";

const uni = (id: string, extra: Partial<University>): University => ({
  id, slug: id, name: id.toUpperCase(), short_name: null, type: "public", city: null, state: "Selangor", founded: null,
  website: null, summary: null, highlights: [], intakes: [], price_tier: 1, accepts_international_undergrad: true,
  featured: false, source_url: null, last_checked: null, ...extra,
});

const catalog: Catalog = {
  universities: [
    uni("cheap-kl", { type: "public", state: "Selangor", price_tier: 1 }),
    uni("pricey-kl", { type: "private", state: "Kuala Lumpur", price_tier: 3 }),
    uni("penang", { type: "private", state: "Penang", price_tier: 2 }),
    uni("locals-only", { type: "public", state: "Selangor", accepts_international_undergrad: false }),
    uni("no-law", { type: "private", state: "Selangor" }),
  ],
  programs: [{ id: "law", slug: "law", name: "Law", summary: null, description: null, careers: [], levels: ["bachelor"], duration_note: null, featured: false, sort_order: 1 }],
  offerings: ["cheap-kl", "pricey-kl", "penang", "locals-only"].map((u) => ({ university_id: u, program_id: "law", levels: ["bachelor" as const], notes: null })),
};

const answers = (a: Partial<Answers>): Answers => ({ program: "law", level: ANY, student: "malaysian", budget: ANY, region: ANY, type: ANY, ...a });
const ids = (a: Partial<Answers>) => matchUniversities(catalog, answers(a)).map((m) => m.university.id);

describe("matchUniversities", () => {
  it("only lists universities that teach the subject", () => {
    expect(ids({})).not.toContain("no-law");
  });

  it("drops universities that don't take international undergraduates", () => {
    expect(ids({ student: "international", level: "bachelor" })).not.toContain("locals-only");
    expect(ids({ student: "malaysian", level: "bachelor" })).toContain("locals-only");
  });

  it("drops universities that don't offer the chosen level", () => {
    expect(ids({ level: "phd" })).toEqual([]);
  });

  it("puts the closest match first and explains why", () => {
    const [best] = matchUniversities(catalog, answers({ region: "central", type: "public", budget: "1" }));
    expect(best.university.id).toBe("cheap-kl");
    expect(best.reasons).toEqual(expect.arrayContaining(["Teaches Law", "Fits your budget (rough guide)"]));
  });

  it("warns when a university is outside the area or over budget", () => {
    const penang = matchUniversities(catalog, answers({ region: "central", budget: "1" })).find((m) => m.university.id === "penang")!;
    expect(penang.warnings).toEqual(expect.arrayContaining(["May cost more than your budget"]));
    expect(penang.warnings.some((w) => w.startsWith("Outside the area"))).toBe(true);
  });

  it("returns at most the limit", () => {
    expect(matchUniversities(catalog, answers({}), 2)).toHaveLength(2);
  });
});

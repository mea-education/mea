import { regionOf, REGIONS, UNI_TYPES, type Catalog, type University } from "@/features/catalog";
import { ANY, type Answers } from "./questions";

export type Match = { university: University; score: number; reasons: string[]; warnings: string[] };

const UNDERGRAD = new Set(["foundation", "diploma", "bachelor", ANY]);

/**
 * Ranks universities against the quiz answers. Simple, explainable points:
 * the subject must be offered; place, type and budget add or remove points.
 */
export function matchUniversities(c: Catalog, a: Answers, limit = 6): Match[] {
  const program = c.programs.find((p) => p.slug === a.program);
  const offered = new Map(program ? c.offerings.filter((o) => o.program_id === program.id).map((o) => [o.university_id, o]) : []);
  const results: Match[] = [];

  for (const u of c.universities) {
    const reasons: string[] = [], warnings: string[] = [];
    let score = 0;

    if (program) {
      const offer = offered.get(u.id);
      if (!offer) continue;
      if (a.level !== ANY && offer.levels.length && !(offer.levels as string[]).includes(a.level)) continue;
      score += 4;
      reasons.push(`Teaches ${program.name}`);
    }
    if (a.student === "international" && !u.accepts_international_undergrad && UNDERGRAD.has(a.level)) continue;

    if (a.region !== ANY) {
      if (regionOf(u.state) === a.region) {
        score += 3;
        reasons.push(`In ${u.city ?? REGIONS.find((r) => r.id === a.region)?.label}`);
      } else warnings.push(`Outside the area you picked (${u.city ?? u.state})`);
    }
    if (a.type !== ANY) {
      if (u.type === a.type) {
        score += 3;
        reasons.push(UNI_TYPES[u.type].label);
      } else score -= 1;
    }
    if (a.budget !== ANY && u.price_tier) {
      if (u.price_tier <= Number(a.budget)) {
        score += 2;
        reasons.push("Fits your budget (rough guide)");
      } else {
        score -= 3;
        warnings.push("May cost more than your budget");
      }
    }
    results.push({ university: u, score, reasons, warnings });
  }

  return results.sort((x, y) => y.score - x.score || Number(y.university.featured) - Number(x.university.featured) || x.university.name.localeCompare(y.university.name)).slice(0, limit);
}

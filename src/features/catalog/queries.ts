import type { Catalog, Program, University } from "./types";

/* Pure helpers over the catalog. Safe to use on the server and in the browser. */

export const findUniversity = (c: Catalog, slug: string) => c.universities.find((u) => u.slug === slug) ?? null;
export const findProgram = (c: Catalog, slug: string) => c.programs.find((p) => p.slug === slug) ?? null;

export function programsAt(c: Catalog, university: University): Program[] {
  const ids = new Set(c.offerings.filter((o) => o.university_id === university.id).map((o) => o.program_id));
  return c.programs.filter((p) => ids.has(p.id));
}

export function universitiesOffering(c: Catalog, program: Program): University[] {
  const ids = new Set(c.offerings.filter((o) => o.program_id === program.id).map((o) => o.university_id));
  return c.universities.filter((u) => ids.has(u.id));
}

/** How many programs each university offers, and how many universities offer each program */
export function countOfferings(c: Catalog) {
  const byUniversity = new Map<string, number>(), byProgram = new Map<string, number>();
  for (const o of c.offerings) {
    byUniversity.set(o.university_id, (byUniversity.get(o.university_id) ?? 0) + 1);
    byProgram.set(o.program_id, (byProgram.get(o.program_id) ?? 0) + 1);
  }
  return { byUniversity, byProgram };
}

export const displayName = (u: University) => u.short_name && u.short_name !== u.name ? `${u.name} (${u.short_name})` : u.name;
export const place = (u: University) => [u.city, u.state].filter((x, i, all) => x && all.indexOf(x) === i).join(", ");

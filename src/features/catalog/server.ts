import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { createServerSupabase } from "@/shared/lib/supabase";
import type { Catalog, Offering, Program, University } from "./types";

const EMPTY: Catalog = { universities: [], programs: [], offerings: [] };

/**
 * Every published university, program and offering. The data is small, so it is loaded
 * whole and cached; changes in Supabase show on the site within a few minutes.
 */
export async function getCatalog(): Promise<Catalog> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  const db = createServerSupabase();
  if (!db) return EMPTY;
  const [u, p, o] = await Promise.all([
    db.from("universities").select("*"),
    db.from("programs").select("*"),
    db.from("university_programs").select("university_id, program_id, levels, notes"),
  ]);
  const error = u.error ?? p.error ?? o.error;
  if (error) {
    console.error("Could not load universities and programs:", error.message);
    return EMPTY;
  }
  const universities = (u.data as (University & { published: boolean })[])
    .filter((x) => x.published !== false)
    .sort((a, b) => a.name.localeCompare(b.name));
  const programs = (p.data as (Program & { published: boolean })[])
    .filter((x) => x.published !== false)
    .sort((a, b) => a.sort_order - b.sort_order || a.name.localeCompare(b.name));
  const live = new Set([...universities, ...programs].map((x) => x.id));
  const offerings = (o.data as Offering[]).filter((x) => live.has(x.university_id) && live.has(x.program_id));
  return { universities, programs, offerings };
}

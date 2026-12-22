import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { createServerSupabase } from "@/shared/lib/supabase";
import type { Catalog, Offering, Program, University } from "./types";

const EMPTY: Catalog = { universities: [], programs: [], offerings: [] };

async function load() {
  const db = createServerSupabase();
  if (!db) return { error: "Supabase is not set up" } as const;
  const [u, p, o] = await Promise.all([
    db.from("universities").select("*"),
    db.from("programs").select("*"),
    db.from("university_programs").select("university_id, program_id, levels, notes"),
  ]);
  const error = u.error ?? p.error ?? o.error;
  if (error) return { error: error.message } as const;
  return { u: u.data, p: p.data, o: o.data } as const;
}

/**
 * Every published university, program and offering. The data is small, so it is loaded
 * whole and cached; changes in Supabase show on the site within a few minutes.
 */
export async function getCatalog(): Promise<Catalog> {
  "use cache";
  cacheTag("catalog");

  /* one retry, for a brief network blip */
  let data = await load();
  if ("error" in data && createServerSupabase()) data = await load();
  if ("error" in data) {
    console.error("Could not load universities and programs:", data.error);
    /* Keep the empty result only briefly, so the site recovers within seconds.
       stale 30s and expire 5 min keep pages prerenderable; revalidate 10s refreshes soon. */
    cacheLife({ stale: 30, revalidate: 10, expire: 300 });
    return EMPTY;
  }
  cacheLife("minutes");

  const universities = (data.u as (University & { published: boolean })[])
    .filter((x) => x.published !== false)
    .sort((a, b) => a.name.localeCompare(b.name));
  const programs = (data.p as (Program & { published: boolean })[])
    .filter((x) => x.published !== false)
    .sort((a, b) => a.sort_order - b.sort_order || a.name.localeCompare(b.name));
  const live = new Set([...universities, ...programs].map((x) => x.id));
  const offerings = (data.o as Offering[]).filter((x) => live.has(x.university_id) && live.has(x.program_id));
  return { universities, programs, offerings };
}

/**
 * Slugs of published universities and programs, for Proxy (src/proxy.ts) to send a real
 * 404 status for unknown pages before streaming starts. Proxy can't use "use cache" or
 * "server-only", so this is a plain read with its own short memory cache.
 *
 * Fails open: if the database can't be reached, it returns null and the page decides
 * (it still shows "not found" for unknown slugs, just with a 200 status).
 */

export type Slugs = { universities: Set<string>; programs: Set<string> };

const TTL = 5 * 60 * 1000;
let cached: { at: number; slugs: Slugs } | null = null;
let loading: Promise<Slugs | null> | null = null;

async function fetchSlugs(table: "universities" | "programs"): Promise<Set<string>> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("Supabase is not set up");
  const res = await fetch(`${url}/rest/v1/${table}?select=slug&published=eq.true`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
    signal: AbortSignal.timeout(2000),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`${table}: ${res.status}`);
  return new Set(((await res.json()) as { slug: string }[]).map((r) => r.slug));
}

export async function getLiveSlugs(): Promise<Slugs | null> {
  if (cached && Date.now() - cached.at < TTL) return cached.slugs;
  loading ??= Promise.all([fetchSlugs("universities"), fetchSlugs("programs")])
    .then(([universities, programs]) => {
      cached = { at: Date.now(), slugs: { universities, programs } };
      return cached.slugs;
    })
    .catch((error: unknown) => {
      console.error("Could not load slugs for 404 checks:", error instanceof Error ? error.message : error);
      return cached?.slugs ?? null;
    })
    .finally(() => { loading = null; });
  return loading;
}

import type { CSSProperties } from "react";
import Link from "next/link";
import { countOfferings, UNI_TYPES, type Catalog, type UniType } from "@/features/catalog";
import { UniversityCard } from "./UniversityCard";

/** Home page section: a few featured universities and the count of each type. */
export function UniversitiesSection({ catalog }: { catalog: Catalog }) {
  const { byUniversity } = countOfferings(catalog);
  const featured = catalog.universities.filter((u) => u.featured).slice(0, 6);
  const picks = featured.length ? featured : catalog.universities.slice(0, 6);
  const counts = (Object.keys(UNI_TYPES) as UniType[]).map((t) => ({ type: t, n: catalog.universities.filter((u) => u.type === t).length })).filter((c) => c.n);

  return (
    <section id="universities" className="py-0">
      <div className="inset dark">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label">Universities</p>
            <h2>Where you could study</h2>
            <p className="lead">Public universities, private ones, and campuses of well-known foreign universities. Here are a few to start with.</p>
          </div>
          <Link href="/universities" className="btn white">See all universities</Link>
        </div>
        {picks.length ? (
          <ul className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {picks.map((u, i) => (
              <li key={u.id} className="pop grid" style={{ "--d": i } as CSSProperties}><UniversityCard university={u} programCount={byUniversity.get(u.id) ?? 0} dark /></li>
            ))}
          </ul>
        ) : <p className="mt-10 text-lg text-cream/80">We&apos;re adding universities now. Ask us in the meantime.</p>}
        {counts.length > 0 && (
          <ul className="mt-10 grid gap-4 border-t border-cream/15 pt-8 sm:grid-cols-3">
            {counts.map(({ type, n }) => (
              <li key={type} className="flex items-baseline gap-3">
                <b className="text-[44px] leading-none font-bold tracking-[-.04em] text-gold tabular-nums">{n}</b>
                <span className="font-semibold text-cream/80">{(n === 1 ? UNI_TYPES[type].label : UNI_TYPES[type].plural).toLowerCase()}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

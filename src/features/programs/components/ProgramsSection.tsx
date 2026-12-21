import type { CSSProperties } from "react";
import Link from "next/link";
import { countOfferings, type Catalog } from "@/features/catalog";
import { ProgramCard } from "./ProgramCard";

/** Home page section: featured programs. */
export function ProgramsSection({ catalog }: { catalog: Catalog }) {
  const { byProgram } = countOfferings(catalog);
  const featured = catalog.programs.filter((p) => p.featured);
  const picks = (featured.length ? featured : catalog.programs).slice(0, 8);

  return (
    <section id="programs">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label">Programs</p>
            <h2>What you can study</h2>
            <p className="lead">
              {catalog.programs.length > picks.length ? `${catalog.programs.length} fields, from business to medicine. These are the ones students ask about most.` : "Fields students ask about most. Open one to see where you can study it."}
            </p>
          </div>
          <Link href="/programs" className="btn white">See all programs</Link>
        </div>
        {picks.length ? (
          <ul className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {picks.map((p, i) => (
              <li key={p.id} className="pop" style={{ "--d": i % 4 } as CSSProperties}><ProgramCard program={p} universityCount={byProgram.get(p.id) ?? 0} index={i} /></li>
            ))}
          </ul>
        ) : <p className="lead">We&apos;re adding programs now. Ask us in the meantime.</p>}
      </div>
    </section>
  );
}

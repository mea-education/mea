"use client";

import { useDeferredValue, useState } from "react";
import { LEVELS, type Program } from "@/features/catalog";
import { EmptyState } from "@/shared/ui/EmptyState";
import { SearchBox } from "@/shared/ui/SearchBox";
import { Select } from "@/shared/ui/Select";
import { ProgramCard } from "./ProgramCard";

/** Search and filters for the full list of programs. */
export function ProgramBrowser({ items }: { items: { program: Program; universityCount: number }[] }) {
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("");
  const q = useDeferredValue(search.trim().toLowerCase());
  const shown = items.filter(({ program: p }) =>
    (!q || [p.name, p.summary, ...p.careers].some((s) => s?.toLowerCase().includes(q))) &&
    (!level || (p.levels as string[]).includes(level)));

  return (
    <>
      <div className="card mt-[clamp(28px,3vw,44px)] grid gap-3 !p-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <SearchBox label="Search programs" placeholder="Search by subject or career, e.g. nurse" value={search} onChange={(e) => setSearch(e.target.value)} />
        <Select label="Study level" value={level} onChange={setLevel} options={[{ value: "", label: "All levels" }, ...LEVELS.map((l) => ({ value: l.id, label: l.label }))]} />
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <h2 aria-live="polite" className="font-sans text-base leading-normal font-bold tracking-normal">{shown.length} {shown.length === 1 ? "program" : "programs"}</h2>
        {(search || level) && <button type="button" onClick={() => { setSearch(""); setLevel(""); }} className="font-bold underline underline-offset-4">Clear filters</button>}
      </div>
      {shown.length ? (
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map(({ program, universityCount }) => <li key={program.id}><ProgramCard program={program} universityCount={universityCount} /></li>)}
        </ul>
      ) : (
        <EmptyState title={items.length ? "No programs match" : "Programs are coming soon"}>
          {items.length ? "Try another word, or ask us: we can help you find the right subject." : "We're adding programs now. Ask us in the meantime."}
        </EmptyState>
      )}
    </>
  );
}

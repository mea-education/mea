"use client";

import { useDeferredValue, useState } from "react";
import { PRICE_TIERS, REGIONS, regionOf, UNI_TYPES, type University } from "@/features/catalog";
import { EmptyState } from "@/shared/ui/EmptyState";
import { SearchBox } from "@/shared/ui/SearchBox";
import { Select } from "@/shared/ui/Select";
import { UniversityCard } from "./UniversityCard";

type Item = { university: University; programIds: string[] };
const BLANK = { q: "", type: "", region: "", cost: "", program: "" };

/** Search and filters for the full list of universities. */
export function UniversityBrowser({ items, programs }: { items: Item[]; programs: { id: string; name: string }[] }) {
  const [f, setF] = useState(BLANK);
  const q = useDeferredValue(f.q.trim().toLowerCase());
  const pick = (key: keyof typeof BLANK) => (value: string) => setF({ ...f, [key]: value });

  const shown = items.filter(({ university: u, programIds }) =>
    (!q || [u.name, u.short_name, u.city, u.state].some((s) => s?.toLowerCase().includes(q))) &&
    (!f.type || u.type === f.type) &&
    (!f.region || regionOf(u.state) === f.region) &&
    (!f.cost || (u.price_tier != null && u.price_tier <= Number(f.cost))) &&
    (!f.program || programIds.includes(f.program)));
  const filtered = Object.values(f).some(Boolean);

  return (
    <>
      <div className="card mt-[clamp(28px,3vw,44px)] grid gap-3 !p-3 md:grid-cols-2 xl:grid-cols-[minmax(0,1.2fr)_repeat(4,minmax(0,1fr))]">
        <SearchBox label="Search universities" placeholder="Name or city" value={f.q} onChange={(e) => pick("q")(e.target.value)} className="md:col-span-2 xl:col-span-1" />
        <Select label="Type" value={f.type} onChange={pick("type")} options={[{ value: "", label: "All types" }, ...Object.entries(UNI_TYPES).map(([value, t]) => ({ value, label: t.label, short: t.short }))]} />
        <Select label="Region" value={f.region} onChange={pick("region")} options={[{ value: "", label: "All regions" }, ...REGIONS.map((r) => ({ value: r.id, label: r.label, short: "short" in r ? r.short : undefined }))]} />
        <Select label="Program" value={f.program} onChange={pick("program")} options={[{ value: "", label: "All programs" }, ...programs.map((p) => ({ value: p.id, label: p.name }))]} />
        <Select label="Rough cost" value={f.cost} onChange={pick("cost")} options={[{ value: "", label: "Any cost" }, ...Object.entries(PRICE_TIERS).map(([value, label]) => ({ value, label: `${label} cost${value === "3" ? "" : " or less"}`, short: value === "3" ? undefined : `${label} or less` }))]} />
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <h2 aria-live="polite" className="font-sans text-base leading-normal font-bold tracking-normal">{shown.length} {shown.length === 1 ? "university" : "universities"}</h2>
        {filtered && <button type="button" onClick={() => setF(BLANK)} className="font-bold underline underline-offset-4">Clear filters</button>}
      </div>
      {shown.length ? (
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map(({ university, programIds }) => <li key={university.id} className="grid"><UniversityCard university={university} programCount={programIds.length} /></li>)}
        </ul>
      ) : (
        <EmptyState title={items.length ? "No universities match" : "Universities are coming soon"}>
          {items.length ? "Try fewer filters, or ask us: we know places that aren't listed yet." : "We're adding universities now. Ask us in the meantime."}
        </EmptyState>
      )}
      <p className="mt-8 text-[15px] text-ink/65">The cost guide is a rough comparison for a typical bachelor&apos;s degree, not a fee. Always check current fees with the university.</p>
    </>
  );
}

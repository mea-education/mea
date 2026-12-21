import Link from "next/link";
import { place, PRICE_TIERS, UNI_TYPES, type Program, type University } from "@/features/catalog";
import { SITE } from "@/shared/config/site";
import { Badge } from "@/shared/ui/Badge";
import { Breadcrumbs } from "@/shared/ui/Breadcrumbs";
import { ArrowRight, ArrowUpRight, Check } from "@/shared/ui/icons";
import { JsonLd } from "@/shared/ui/JsonLd";
import { CostGuide } from "./CostGuide";

const TONE = { public: "red", private: "ink", branch_campus: "gold" } as const;

export function UniversityProfile({ university: u, programs }: { university: University; programs: Program[] }) {
  const facts = [
    { term: "Location", value: place(u) },
    { term: "Type", value: UNI_TYPES[u.type].label },
    { term: "Founded", value: u.founded ? String(u.founded) : null },
    { term: "Rough cost", value: u.price_tier ? <CostGuide tier={u.price_tier} /> : null },
    { term: "Intakes", value: u.intakes.length ? u.intakes.join(", ") : null },
  ].filter((f) => f.value);
  const checked = u.last_checked && new Date(u.last_checked).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  return (
    <section className="pt-[clamp(28px,4vw,56px)]">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "CollegeOrUniversity", name: u.name, alternateName: u.short_name ?? undefined,
        url: u.website ?? undefined, foundingDate: u.founded ? String(u.founded) : undefined, description: u.summary ?? undefined,
        address: { "@type": "PostalAddress", addressLocality: u.city ?? undefined, addressRegion: u.state ?? undefined, addressCountry: "MY" },
        mainEntityOfPage: `${SITE.url}/universities/${u.slug}`,
      }} />
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Universities", href: "/universities" }, { label: u.short_name ?? u.name }]} />
        <div className="mt-[clamp(28px,4vw,48px)] grid items-start gap-[clamp(28px,4vw,64px)] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={TONE[u.type]}>{UNI_TYPES[u.type].label}</Badge>
              {u.short_name && <Badge>{u.short_name}</Badge>}
            </div>
            <h1 className="mt-5 max-w-[18ch]">{u.name}</h1>
            {u.summary && <p className="lead">{u.summary}</p>}
            {(u.highlights.length > 0 || !u.accepts_international_undergrad) && (
              <ul className="mt-9 grid gap-3">
                {u.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3.5 text-lg font-semibold">
                    <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-tomato text-cream"><Check size={16} strokeWidth={3} /></span>{h}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <aside className="card grid gap-6 lg:sticky lg:top-32">
            <h2 className="text-2xl">At a glance</h2>
            <dl className="grid">
              {facts.map(({ term, value }) => (
                <div key={term} className="flex justify-between gap-6 border-b-2 border-cream py-3 last:border-0">
                  <dt className="font-semibold text-ink/60">{term}</dt>
                  <dd className="text-right font-bold">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="grid gap-3">
              <a className="btn w-full" href="#consult">Ask us about {u.short_name ?? "this university"}</a>
              {u.website && <a className="btn white w-full gap-2" href={u.website} target="_blank" rel="noopener">Official website <ArrowUpRight size={18} /></a>}
            </div>
          </aside>
        </div>

        <div className="mt-[clamp(56px,6vw,88px)]">
          <p className="label">Programs</p>
          <h2>What you can study here</h2>
          {programs.length ? (
            <>
              <p className="lead">The main fields this university teaches. Exact courses, entry rules and fees are on its website, or ask us.</p>
              <ul className="mt-9 flex flex-wrap gap-3">
                {programs.map((p) => (
                  <li key={p.id}>
                    <Link href={`/programs/${p.slug}`} className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-5 font-bold shadow-soft transition hover:-translate-y-0.5 hover:bg-ink hover:text-cream">
                      {p.name}<ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : <p className="lead">We haven&apos;t listed programs for this university yet. Ask us and we&apos;ll check for you.</p>}
        </div>

        <p className="mt-12 max-w-[70ch] rounded-3xl bg-white/60 px-6 py-5 text-[15px] text-ink/70">
          {checked ? `Checked on ${checked}. ` : ""}
          Courses, entry rules and fees change every year, so confirm them on{" "}
          {u.source_url ? <a href={u.source_url} target="_blank" rel="noopener" className="font-bold underline underline-offset-4">the university&apos;s website</a> : "the university's website"} before you apply.
          {u.price_tier && ` The cost guide (${PRICE_TIERS[u.price_tier].toLowerCase()}) is a rough comparison, not a fee.`}
        </p>
      </div>
    </section>
  );
}

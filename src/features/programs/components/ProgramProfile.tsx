import { levelLabel, UNI_TYPES, type Program, type University, type UniType } from "@/features/catalog";
import { UniversityCard } from "@/features/universities";
import { Breadcrumbs } from "@/shared/ui/Breadcrumbs";
import { Briefcase, Cap, Clock } from "@/shared/ui/icons";

export function ProgramProfile({ program: p, universities }: { program: Program; universities: University[] }) {
  const groups = (Object.keys(UNI_TYPES) as UniType[]).map((type) => ({ type, list: universities.filter((u) => u.type === type) })).filter((g) => g.list.length);

  return (
    <section className="pt-[clamp(28px,4vw,56px)]">
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Programs", href: "/programs" }, { label: p.name }]} />
        <p className="label mt-[clamp(28px,4vw,48px)]">Program</p>
        <h1 className="max-w-[18ch]">{p.name}</h1>
        {p.summary && <p className="lead">{p.summary}</p>}

        <div className="mt-[clamp(32px,4vw,56px)] grid items-start gap-[clamp(28px,4vw,64px)] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div className="grid gap-10">
            {p.description && <p className="max-w-[62ch] text-[clamp(18px,1.5vw,20px)] leading-relaxed">{p.description}</p>}
            {p.careers.length > 0 && (
              <div>
                <h2 className="flex items-center gap-3 text-[26px]"><span className="tile !size-12 !rounded-2xl"><Briefcase size={24} className="text-cream" /></span>Where it can lead</h2>
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {p.careers.map((c) => <li key={c} className="rounded-full bg-white px-5 py-2.5 font-semibold shadow-soft">{c}</li>)}
                </ul>
              </div>
            )}
          </div>
          <aside className="card grid gap-6 lg:sticky lg:top-32">
            {p.levels.length > 0 && (
              <div>
                <h2 className="flex items-center gap-2.5 font-sans text-xl font-semibold tracking-[-.02em]"><Cap size={22} className="text-tomato" />Levels</h2>
                <p className="mt-2 font-semibold">{p.levels.map(levelLabel).join(", ")}</p>
              </div>
            )}
            {p.duration_note && (
              <div>
                <h2 className="flex items-center gap-2.5 font-sans text-xl font-semibold tracking-[-.02em]"><Clock size={22} className="text-tomato" />How long it takes</h2>
                <p className="mt-2">{p.duration_note}</p>
              </div>
            )}
            <a className="btn w-full" href="#consult">Ask us about {p.name}</a>
          </aside>
        </div>

        <div className="mt-[clamp(56px,6vw,88px)]">
          <p className="label">Universities</p>
          <h2>Where you can study it</h2>
          {universities.length ? (
            <>
              <p className="lead">{universities.length} {universities.length === 1 ? "university teaches" : "universities teach"} {p.name.toLowerCase()} in our list. Check each one for the exact course and entry rules.</p>
              {groups.map(({ type, list }) => (
                <div key={type} className="mt-10">
                  <h3 className="text-xl">{UNI_TYPES[type].plural} <span className="text-ink/65">({list.length})</span></h3>
                  <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {list.map((u) => <li key={u.id} className="grid"><UniversityCard university={u} /></li>)}
                  </ul>
                </div>
              ))}
            </>
          ) : <p className="lead">We haven&apos;t linked universities to this program yet. Ask us and we&apos;ll find some for you.</p>}
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { levelLabel, type Program } from "@/features/catalog";
import { ArrowRight } from "@/shared/ui/icons";

export function ProgramCard({ program: p, universityCount, index }: { program: Program; universityCount: number; index?: number }) {
  return (
    <article className="group relative flex h-full flex-col rounded-3xl bg-white p-[clamp(22px,2.2vw,30px)] shadow-soft transition duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1.5 hover:shadow-[0_18px_44px_rgb(20_20_20/.12)]">
      {index != null && <span className="text-[15px] font-bold text-tomato-600 tabular-nums">{String(index + 1).padStart(2, "0")}</span>}
      <h3 className={index != null ? "mt-3" : ""}>
        <Link href={`/programs/${p.slug}`} className="after:absolute after:inset-0 after:rounded-3xl">{p.name}</Link>
      </h3>
      {p.summary && <p className="mt-2 text-base leading-relaxed text-ink/70">{p.summary}</p>}
      {p.levels.length > 0 && (
        <p className="mt-4 text-[14px] font-semibold text-ink/65">{p.levels.map(levelLabel).map((l) => l.replace(" degree", "")).join(" · ")}</p>
      )}
      <div className="mt-auto flex items-center justify-between gap-3 pt-6 text-[14px] font-bold text-ink/70">
        <span>{universityCount ? `At ${universityCount} ${universityCount === 1 ? "university" : "universities"}` : "Ask us where to study it"}</span>
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-cream transition-colors group-hover:bg-tomato group-hover:text-cream"><ArrowRight size={18} /></span>
      </div>
    </article>
  );
}

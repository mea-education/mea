import Link from "next/link";
import { place, UNI_TYPES, type University } from "@/features/catalog";
import { Badge } from "@/shared/ui/Badge";
import { ArrowRight, Pin } from "@/shared/ui/icons";
import { CostGuide } from "./CostGuide";

const TONE = { public: "red", private: "ink", branch_campus: "gold" } as const;

export function UniversityCard({ university: u, programCount, dark = false, className = "" }: {
  university: University;
  programCount?: number;
  dark?: boolean;
  className?: string;
}) {
  return (
    <article className={`group relative flex flex-col rounded-3xl p-[clamp(22px,2.2vw,30px)] transition duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1.5 ${dark ? "bg-cream/[.07] text-cream ring-1 ring-cream/10 hover:bg-cream/[.11]" : "bg-white shadow-soft hover:shadow-[0_18px_44px_rgb(20_20_20/.12)]"} ${className}`}>
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone={dark ? "light" : TONE[u.type]}>{UNI_TYPES[u.type].short}</Badge>
        {u.short_name && <span className={`text-[13px] font-bold ${dark ? "text-cream/60" : "text-ink/65"}`}>{u.short_name}</span>}
      </div>
      <h3 className="mt-4">
        <Link href={`/universities/${u.slug}`} className="after:absolute after:inset-0 after:rounded-3xl">{u.name}</Link>
      </h3>
      <p className={`mt-2 flex items-center gap-1.5 text-[15px] font-semibold ${dark ? "text-cream/70" : "text-ink/65"}`}><Pin size={16} className="shrink-0" />{place(u)}</p>
      {u.summary && <p className={`mt-3 line-clamp-3 text-base leading-relaxed ${dark ? "text-cream/80" : "text-ink/75"}`}>{u.summary}</p>}
      <div className={`mt-auto flex items-center justify-between gap-3 pt-6 text-[14px] font-bold ${dark ? "text-cream/80" : "text-ink/70"}`}>
        <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {programCount != null && <span>{programCount} {programCount === 1 ? "program" : "programs"}</span>}
          <CostGuide tier={u.price_tier} dark={dark} />
        </span>
        <span className={`grid size-10 shrink-0 place-items-center rounded-full transition-colors ${dark ? "bg-cream/10 group-hover:bg-gold group-hover:text-ink" : "bg-cream group-hover:bg-tomato group-hover:text-cream"}`}><ArrowRight size={18} /></span>
      </div>
    </article>
  );
}

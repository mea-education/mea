import Link from "next/link";
import { Check } from "@/shared/ui/icons";

const SAMPLE = ["Computer Science & IT", "Business & Management", "Medicine"];

/** Home page teaser for the quiz. */
export function FindUniSection() {
  return (
    <section id="find" className="pb-0">
      <div className="wrap">
        <div className="grid items-center gap-[clamp(32px,5vw,72px)] overflow-hidden rounded-[clamp(28px,3.2vw,44px)] bg-gold p-[clamp(28px,5vw,72px)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div>
            <p className="label">Find your uni</p>
            <h2>Not sure where to apply? Answer six quick questions.</h2>
            <p className="lead text-ink">Tell us what you want to study, your budget and where you&apos;d like to live. We&apos;ll show universities worth a closer look, and why.</p>
            <div className="btns"><Link className="btn ink" href="/find-your-uni">Find your uni</Link></div>
          </div>
          <div aria-hidden="true" className="relative mx-auto w-full max-w-[440px] select-none">
            <div className="absolute inset-x-8 -top-4 bottom-6 rotate-[-4deg] rounded-[28px] bg-white/45" />
            <div className="relative rotate-[1.5deg] rounded-[28px] bg-white p-7 shadow-[0_24px_60px_rgb(20_20_20/.16)]">
              <p className="text-[14px] font-bold text-ink/65">Question 1 of 6</p>
              <div className="mt-3 h-2 rounded-full bg-cream"><i className="block h-full w-1/6 rounded-full bg-tomato" /></div>
              <p className="mt-5 text-[22px] leading-tight font-semibold tracking-[-.02em]">What would you like to study?</p>
              <ul className="mt-5 grid gap-2.5">
                {SAMPLE.map((s, i) => (
                  <li key={s} className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 font-bold ${i === 0 ? "border-ink bg-ink text-cream" : "border-ink/10 bg-cream/60"}`}>
                    <span className={`grid size-6 place-items-center rounded-full border-2 ${i === 0 ? "border-gold bg-gold text-ink" : "border-ink/25 bg-white"}`}>{i === 0 && <Check size={13} strokeWidth={3.5} />}</span>{s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

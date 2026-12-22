"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { place, UNI_TYPES, type Catalog } from "@/features/catalog";
import { ConsultSection } from "@/features/leads";
import { Badge } from "@/shared/ui/Badge";
import { Alert, ArrowRight, Check } from "@/shared/ui/icons";
import { matchUniversities } from "../match";
import { buildQuestions, type Answers, type QuestionId } from "../questions";

const EMPTY: Answers = { program: "", level: "", student: "", budget: "", region: "", type: "" };

/** The quiz, its results, and a consultation form that carries the answers. */
export function FindUni({ catalog }: { catalog: Catalog }) {
  const questions = useMemo(() => buildQuestions(catalog.programs), [catalog.programs]);
  const [answers, setAnswers] = useState<Answers>(EMPTY);
  const [step, setStep] = useState(0);
  const top = useRef<HTMLDivElement>(null);
  const finished = step >= questions.length;
  const q = questions[Math.min(step, questions.length - 1)];
  const matches = useMemo(() => (finished ? matchUniversities(catalog, answers) : []), [finished, catalog, answers]);

  const go = (next: number) => {
    setStep(next);
    requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };
  const choose = (id: QuestionId, value: string) => {
    setAnswers({ ...answers, [id]: value });
    go(step + 1);
  };

  /* What the adviser sees with the lead */
  const label = (id: QuestionId) => questions.find((x) => x.id === id)?.options.find((o) => o.value === answers[id])?.label ?? "-";
  const summary = finished ? {
    "Wants to study": label("program"), Level: label("level"), Student: label("student"), Budget: label("budget"),
    Area: label("region"), "University type": label("type"), "Top matches": matches.map((m) => m.university.name),
  } : null;

  return (
    <>
      <section className="pt-[clamp(28px,3vw,40px)] pb-0">
        <div className="wrap" ref={top} style={{ scrollMarginTop: 120 }}>
          {!finished ? (
            <div className="card !p-[clamp(22px,4vw,56px)]">
              <div className="flex items-center justify-between gap-4 text-[15px] font-bold">
                <span>Question {step + 1} of {questions.length}</span>
                {step > 0 && <button type="button" onClick={() => go(step - 1)} className="underline underline-offset-4">Back</button>}
              </div>
              <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-cream" aria-hidden="true">
                <i className="block h-full rounded-full bg-tomato transition-[width] duration-500 ease-[cubic-bezier(.16,1,.3,1)]" style={{ width: `${(step / questions.length) * 100}%` }} />
              </div>
              <fieldset key={q.id} className="mt-[clamp(28px,4vw,48px)] animate-enter">
                <legend className="text-[clamp(28px,3.2vw,44px)] leading-[1.15] font-semibold tracking-[-.03em] text-balance">{q.title}</legend>
                <p className="mt-3 text-lg text-ink/70">{q.help}</p>
                <div className={`mt-8 grid gap-3 ${q.wide ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"}`}>
                  {q.options.map((o) => {
                    const on = answers[q.id] === o.value;
                    return (
                      <label key={o.value} className={`group flex min-h-[64px] cursor-pointer items-center gap-4 rounded-2xl border-2 px-5 py-3.5 transition ${on ? "border-ink bg-ink text-cream" : "border-ink/10 bg-cream/50 hover:border-ink/40 hover:bg-white"}`}>
                        <input type="radio" name={q.id} value={o.value} checked={on} onChange={() => choose(q.id, o.value)} className="sr-only" />
                        <span className={`grid size-7 shrink-0 place-items-center rounded-full border-2 ${on ? "border-gold bg-gold text-ink" : "border-ink/25 bg-white group-hover:border-ink/50"}`}>{on && <Check size={15} strokeWidth={3.5} />}</span>
                        <span>
                          <span className="block font-bold">{o.label}</span>
                          {o.hint && <span className={`block text-[15px] ${on ? "text-cream/75" : "text-ink/65"}`}>{o.hint}</span>}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </div>
          ) : (
            <div className="animate-enter">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="label">Your results</p>
                  <h2>{matches.length ? "Universities worth a closer look" : "We couldn't find a match"}</h2>
                  <p className="lead">
                    {matches.length ? "Based on your answers and our list. It's a starting point, not a ranking: an adviser can help you compare them properly." : "Nothing in our list fits all of your answers. Try changing one, or ask us: we know places that aren't listed yet."}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button type="button" className="btn white" onClick={() => go(0)}>Change answers</button>
                  <button type="button" className="btn white" onClick={() => { setAnswers(EMPTY); go(0); }}>Start again</button>
                </div>
              </div>
              <ol className="mt-10 grid gap-4 lg:grid-cols-2">
                {matches.map(({ university: u, reasons, warnings }, i) => (
                  <li key={u.id} className="group relative flex gap-5 rounded-3xl bg-white p-[clamp(20px,2.4vw,32px)] shadow-soft transition hover:-translate-y-1">
                    <span className={`grid size-12 shrink-0 place-items-center rounded-full text-lg font-bold ${i === 0 ? "bg-gold" : "bg-cream"}`}>{i + 1}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2"><Badge>{UNI_TYPES[u.type].short}</Badge><span className="text-[14px] font-semibold text-ink/65">{place(u)}</span></div>
                      <h3 className="mt-2.5"><Link href={`/universities/${u.slug}`} className="after:absolute after:inset-0 after:rounded-3xl">{u.name}</Link></h3>
                      <ul className="mt-3 grid gap-1.5 text-[15px] font-semibold">
                        {reasons.map((r) => <li key={r} className="flex items-start gap-2"><Check size={18} strokeWidth={3} className="mt-0.5 shrink-0 text-[#1F7A4D]" />{r}</li>)}
                        {warnings.map((w) => <li key={w} className="flex items-start gap-2 text-ink/65"><Alert size={18} className="mt-0.5 shrink-0 text-[#B3261E]" />{w}</li>)}
                      </ul>
                    </div>
                    <ArrowRight size={20} className="mt-1 shrink-0 text-ink/40 transition group-hover:translate-x-1 group-hover:text-ink" />
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </section>
      <ConsultSection
        interest={finished ? "Find your uni results" : undefined}
        quiz={summary}
        title={finished ? "Talk your results through with us" : "Rather talk to a person?"}
        lead={finished ? "Send your answers to an adviser. We'll help you compare these universities and check entry rules and fees." : undefined}
      />
    </>
  );
}

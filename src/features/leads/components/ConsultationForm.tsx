"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, type ReactNode } from "react";
import { Dropdown } from "@/shared/ui/Dropdown";
import { Alert, Check } from "@/shared/ui/icons";
import { sendLead } from "../actions";
import { LIMITS, STUDY_LEVELS, type LeadField, type LeadState } from "../fields";
import { Turnstile } from "./Turnstile";

const input =
  "w-full min-h-[54px] rounded-2xl border-2 border-ink/15 bg-white px-[18px] py-2.5 text-[17px] font-medium text-ink outline-none transition-colors placeholder:text-ink/45 hover:border-ink/30 focus:border-ink aria-[invalid=true]:border-[#C2261A]";

function Field({ name, label, hint, error, children }: { name: LeadField; label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div className="grid content-start gap-2">
      <label htmlFor={`lead-${name}`} className="text-[15px] font-bold">
        {label} {hint && <span className="font-semibold text-ink/55">{hint}</span>}
      </label>
      {children}
      {error && <p id={`lead-${name}-error`} className="flex items-start gap-1.5 text-[15px] font-semibold text-[#B3261E]"><Alert size={18} className="mt-0.5 shrink-0" />{error}</p>}
    </div>
  );
}

/** The consultation form. `interest` and `quiz` are sent with the lead so the adviser has context. */
export function ConsultationForm({ interest, quiz }: { interest?: string; quiz?: Record<string, unknown> | null }) {
  const [state, action, pending] = useActionState<LeadState, FormData>(sendLead, { status: "idle" });
  const source = useRef<HTMLInputElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const errors = state.errors ?? {};
  const v = state.values ?? {};
  const aria = (name: LeadField) => ({
    id: `lead-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `lead-${name}-error` : undefined,
  });

  useEffect(() => { if (state.status === "sent") done.current?.focus(); }, [state.status]);
  /* Which page the request came from */
  useEffect(() => { if (source.current) source.current.value = location.pathname; });

  if (state.status === "sent") {
    return (
      <div ref={done} tabIndex={-1} role="status" className="grid justify-items-start gap-4 outline-none">
        <span className="grid size-14 place-items-center rounded-full bg-gold"><Check size={28} strokeWidth={3} /></span>
        <h3 className="text-[28px] leading-tight">Thanks, we&apos;ve got it.</h3>
        <p className="max-w-[44ch] text-ink/75">An adviser will reply soon, by email or WhatsApp. Please check your spam folder if you don&apos;t see our email.</p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="grid gap-5">
      <input type="hidden" name="source" ref={source} />
      {interest && <input type="hidden" name="interest" value={interest} />}
      {quiz && <input type="hidden" name="quiz" value={JSON.stringify(quiz)} />}
      {/* Spam trap: hidden from people, filled in by bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {interest && <p className="rounded-2xl bg-cream px-4 py-3 text-[15px] font-semibold">About: {interest}</p>}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Your name" error={errors.name}>
          <input {...aria("name")} className={input} autoComplete="name" required maxLength={LIMITS.name} placeholder="Your full name" defaultValue={v.name} />
        </Field>
        <Field name="email" label="Email" error={errors.email}>
          <input {...aria("email")} className={input} type="email" autoComplete="email" inputMode="email" required maxLength={LIMITS.email} placeholder="you@example.com" defaultValue={v.email} />
        </Field>
        <Field name="phone" label="Phone or WhatsApp" error={errors.phone}>
          <input {...aria("phone")} className={input} type="tel" autoComplete="tel" inputMode="tel" required maxLength={LIMITS.phone} placeholder="+60 12 345 6789" defaultValue={v.phone} />
        </Field>
        <Field name="country" label="Country you live in" error={errors.country}>
          <input {...aria("country")} className={input} autoComplete="country-name" required maxLength={LIMITS.country} placeholder="For example: Malaysia" defaultValue={v.country} />
        </Field>
      </div>
      <Field name="study_level" label="What do you want to study?" error={errors.study_level}>
        {/* React resets the form after each send; a new key shows the kept choice again */}
        <Dropdown
          key={`level-${v.study_level ?? ""}`}
          id="lead-study_level"
          name="study_level"
          className={input}
          placeholder="Choose a study level"
          options={STUDY_LEVELS.map((l) => ({ value: l.id, label: l.label }))}
          defaultValue={v.study_level ?? ""}
          invalid={!!errors.study_level}
          describedBy={errors.study_level ? "lead-study_level-error" : undefined}
        />
      </Field>
      <Field name="message" label="How can we help?" hint="(optional)" error={errors.message}>
        <textarea {...aria("message")} className={`${input} min-h-32 resize-y`} rows={4} maxLength={LIMITS.message} placeholder="For example: the course you're thinking about, your budget, or what's worrying you." defaultValue={v.message} />
      </Field>

      <div className="grid gap-2">
        <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-normal">
          <input
            type="checkbox" name="consent" required defaultChecked={v.consent === "on"}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "lead-consent-error" : undefined}
            className="mt-0.5 size-6 shrink-0 cursor-pointer accent-ink"
          />
          <span>
            Malaysia Education Advisory may use these details to reply to me, as explained in the{" "}
            <Link href="/privacy" className="font-bold underline underline-offset-4">privacy policy</Link>. If I&apos;m under 18, my parent or guardian knows I&apos;m sending this.
          </span>
        </label>
        {errors.consent && <p id="lead-consent-error" className="flex items-center gap-1.5 text-[15px] font-semibold text-[#B3261E]"><Alert size={18} />{errors.consent}</p>}
      </div>

      <Turnstile resetKey={state} />

      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-2xl bg-ink px-5 py-3.5 text-[15px] font-semibold text-cream">{state.message}</p>
      )}
      <button className="btn w-full sm:w-auto sm:justify-self-start disabled:cursor-wait disabled:opacity-70" disabled={pending}>
        {pending ? "Sending…" : "Send my request"}
      </button>
    </form>
  );
}

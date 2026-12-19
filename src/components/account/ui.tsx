import type { ReactNode } from "react";

const base =
  "inline-flex min-h-[54px] items-center justify-center rounded-full px-7 py-3 font-bold no-underline transition-transform duration-350 ease-spring [&:hover:not([disabled])]:-translate-y-0.5 disabled:cursor-default disabled:opacity-60";

export const btn = {
  ink: `${base} bg-ink text-cream`,
  gold: `${base} bg-gold text-ink`,
  plain: `${base} bg-cream text-ink shadow-[inset_0_0_0_2px_rgb(20_20_20/.14)]`,
};

export type NoteState = { text: string; bad?: boolean } | null;

export function Note({ note, className = "" }: { note: NoteState; className?: string }) {
  return (
    <p role="status" hidden={!note} className={`rounded-2xl px-[18px] py-3.5 text-base leading-normal ${note?.bad ? "bg-ink text-cream" : "bg-white"} ${className}`}>
      {note?.text}
    </p>
  );
}

export function Card({ children }: { children: ReactNode }) {
  return <section className="grid justify-items-start gap-[18px] rounded-3xl bg-white p-[clamp(24px,3vw,36px)] shadow-soft">{children}</section>;
}

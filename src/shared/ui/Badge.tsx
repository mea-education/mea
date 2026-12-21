import type { ReactNode } from "react";

const TONES = {
  red: "bg-tomato/12 text-[#A6281A]",
  gold: "bg-gold/30 text-ink",
  ink: "bg-ink/[.07] text-ink",
  light: "bg-cream/12 text-cream",
} as const;

export function Badge({ tone = "ink", children }: { tone?: keyof typeof TONES; children: ReactNode }) {
  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-[13px] leading-5 font-bold ${TONES[tone]}`}>{children}</span>;
}

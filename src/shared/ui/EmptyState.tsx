import type { ReactNode } from "react";

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mt-8 grid justify-items-center gap-3 rounded-3xl border-2 border-dashed border-ink/15 px-6 py-14 text-center">
      <h3>{title}</h3>
      {children && <div className="max-w-[48ch] text-ink/70">{children}</div>}
    </div>
  );
}

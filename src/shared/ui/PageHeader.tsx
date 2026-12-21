import type { ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";

/** Top of every inner page: breadcrumbs, a label, the title and an intro line. */
export function PageHeader({ crumbs, label, title, lead, children }: {
  crumbs: { label: string; href?: string }[];
  label: string;
  title: string;
  lead?: string | null;
  children?: ReactNode;
}) {
  return (
    <section className="pt-[clamp(28px,4vw,56px)] pb-0">
      <div className="wrap">
        <Breadcrumbs items={crumbs} />
        <p className="label mt-[clamp(28px,4vw,48px)]">{label}</p>
        <h1 className="max-w-[20ch]">{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

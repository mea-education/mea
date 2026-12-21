import type { Metadata } from "next";
import { countOfferings } from "@/features/catalog";
import { getCatalog } from "@/features/catalog/server";
import { ConsultSection } from "@/features/leads";
import { ProgramBrowser } from "@/features/programs";
import { PageHeader } from "@/shared/ui/PageHeader";

export const metadata: Metadata = {
  title: "Programs and majors",
  description: "Subjects you can study in Malaysia, from business and IT to medicine and law, and the universities that teach them.",
  alternates: { canonical: "/programs" },
};

export default async function ProgramsPage() {
  const catalog = await getCatalog();
  const { byProgram } = countOfferings(catalog);
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Programs" }]}
        label="Programs"
        title="What you can study in Malaysia"
        lead="Majors and fields of study, what they lead to, and which universities teach them."
      />
      <section className="pt-0">
        <div className="wrap"><ProgramBrowser items={catalog.programs.map((program) => ({ program, universityCount: byProgram.get(program.id) ?? 0 }))} /></div>
      </section>
      <ConsultSection title="Can't decide on a subject?" lead="Tell us what you enjoy and what you're good at. We'll help you think it through." />
    </>
  );
}

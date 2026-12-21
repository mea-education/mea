import type { Metadata } from "next";
import { getCatalog } from "@/features/catalog/server";
import { ConsultSection } from "@/features/leads";
import { UniversityBrowser } from "@/features/universities";
import { PageHeader } from "@/shared/ui/PageHeader";

export const metadata: Metadata = {
  title: "Universities in Malaysia",
  description: "Compare public universities, private universities and foreign branch campuses in Malaysia, by place, type, cost and program.",
  alternates: { canonical: "/universities" },
};

export default async function UniversitiesPage() {
  const catalog = await getCatalog();
  const items = catalog.universities.map((university) => ({
    university,
    programIds: catalog.offerings.filter((o) => o.university_id === university.id).map((o) => o.program_id),
  }));
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Universities" }]}
        label="Universities"
        title="Universities in Malaysia"
        lead="Public universities, private ones and campuses of foreign universities. Filter by place, type, cost or what you want to study."
      />
      <section className="pt-0">
        <div className="wrap"><UniversityBrowser items={items} programs={catalog.programs.map(({ id, name }) => ({ id, name }))} /></div>
      </section>
      <ConsultSection title="Not sure which one fits?" lead="Tell us what you want to study and what matters to you. We'll help you narrow the list down." />
    </>
  );
}

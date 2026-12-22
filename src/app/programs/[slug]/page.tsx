import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { findProgram, universitiesOffering } from "@/features/catalog";
import { getCatalog } from "@/features/catalog/server";
import { ConsultSection } from "@/features/leads";
import { ProgramProfile } from "@/features/programs";
import { ProfileSkeleton } from "@/shared/ui/ProfileSkeleton";

/** Build every published page ahead of time, so its content is in the first HTML.
 *  Slugs added later still render on request. At least one param is required, so a
 *  placeholder (which shows "not found") is used if the catalog could not load. */
export async function generateStaticParams() {
  const slugs = (await getCatalog()).programs.map((x) => ({ slug: x.slug }));
  return slugs.length ? slugs : [{ slug: "__none__" }];
}

export async function generateMetadata({ params }: PageProps<"/programs/[slug]">): Promise<Metadata> {
  const p = findProgram(await getCatalog(), (await params).slug);
  if (!p) return { title: "Program not found", robots: { index: false } };
  return {
    title: `Study ${p.name} in Malaysia`,
    description: p.summary ?? `Where to study ${p.name} in Malaysia.`,
    alternates: { canonical: `/programs/${p.slug}` },
  };
}

async function Profile({ params }: Pick<PageProps<"/programs/[slug]">, "params">) {
  const catalog = await getCatalog();
  const program = findProgram(catalog, (await params).slug);
  if (!program) notFound();
  return (
    <>
      <ProgramProfile program={program} universities={universitiesOffering(catalog, program)} />
      <ConsultSection interest={`Program: ${program.name}`} title={`Thinking about ${program.name}?`} />
    </>
  );
}

export default function ProgramPage({ params }: PageProps<"/programs/[slug]">) {
  return <Suspense fallback={<ProfileSkeleton />}><Profile params={params} /></Suspense>;
}

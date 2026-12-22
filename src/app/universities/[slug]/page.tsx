import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { findUniversity, programsAt } from "@/features/catalog";
import { getCatalog } from "@/features/catalog/server";
import { ConsultSection } from "@/features/leads";
import { UniversityProfile } from "@/features/universities";
import { ProfileSkeleton } from "@/shared/ui/ProfileSkeleton";

/** Build every published page ahead of time, so its content is in the first HTML.
 *  Slugs added later still render on request. At least one param is required, so a
 *  placeholder (which shows "not found") is used if the catalog could not load. */
export async function generateStaticParams() {
  const slugs = (await getCatalog()).universities.map((x) => ({ slug: x.slug }));
  return slugs.length ? slugs : [{ slug: "__none__" }];
}

export async function generateMetadata({ params }: PageProps<"/universities/[slug]">): Promise<Metadata> {
  const u = findUniversity(await getCatalog(), (await params).slug);
  if (!u) return { title: "University not found", robots: { index: false } };
  return {
    title: u.short_name ? `${u.name} (${u.short_name})` : u.name,
    description: u.summary ?? `Study at ${u.name} in Malaysia.`,
    alternates: { canonical: `/universities/${u.slug}` },
  };
}

async function Profile({ params }: Pick<PageProps<"/universities/[slug]">, "params">) {
  const catalog = await getCatalog();
  const university = findUniversity(catalog, (await params).slug);
  if (!university) notFound();
  return (
    <>
      <UniversityProfile university={university} programs={programsAt(catalog, university)} />
      <ConsultSection interest={`University: ${university.name}`} title={`Thinking about ${university.short_name ?? university.name}?`} />
    </>
  );
}

export default function UniversityPage({ params }: PageProps<"/universities/[slug]">) {
  return <Suspense fallback={<ProfileSkeleton />}><Profile params={params} /></Suspense>;
}

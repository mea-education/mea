import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { findUniversity, programsAt } from "@/features/catalog";
import { getCatalog } from "@/features/catalog/server";
import { ConsultSection } from "@/features/leads";
import { UniversityProfile } from "@/features/universities";
import { ProfileSkeleton } from "@/shared/ui/ProfileSkeleton";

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

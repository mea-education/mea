import type { MetadataRoute } from "next";
import { getCatalog } from "@/features/catalog/server";
import { SITE } from "@/shared/config/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { universities, programs } = await getCatalog();
  const page = (path: string, priority: number) => ({ url: `${SITE.url}${path}`, priority });
  return [
    page("/", 1),
    page("/universities", 0.9),
    page("/programs", 0.9),
    page("/find-your-uni", 0.8),
    ...universities.map((u) => page(`/universities/${u.slug}`, 0.7)),
    ...programs.map((p) => page(`/programs/${p.slug}`, 0.7)),
    page("/privacy", 0.2),
  ];
}

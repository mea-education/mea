import type { Catalog } from "@/features/catalog";
import { FindUniSection } from "@/features/find-uni";
import { ConsultSection } from "@/features/leads";
import { ProgramsSection } from "@/features/programs";
import { UniversitiesSection } from "@/features/universities";
import { SITE } from "@/shared/config/site";
import { JsonLd } from "@/shared/ui/JsonLd";
import { About } from "./components/About";
import { Faq } from "./components/Faq";
import { Hero } from "./components/Hero";
import { HowWeWork } from "./components/HowWeWork";
import { ScrollEffects } from "./components/ScrollEffects";
import { Topics } from "./components/Topics";

export function HomePage({ catalog }: { catalog: Catalog }) {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "EducationalOrganization", name: SITE.name, url: SITE.url, logo: `${SITE.url}/logos/logo-b.png`, description: SITE.description, areaServed: "MY" }} />
      <Hero catalog={catalog} />
      <About />
      <ProgramsSection catalog={catalog} />
      <UniversitiesSection catalog={catalog} />
      <FindUniSection />
      <Topics />
      <HowWeWork />
      <Faq />
      <ConsultSection />
      <ScrollEffects />
    </>
  );
}

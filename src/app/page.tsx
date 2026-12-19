import { Checklist } from "@/components/home/Checklist";
import { Faq } from "@/components/home/Faq";
import { Hero } from "@/components/home/Hero";
import { ScrollEffects } from "@/components/home/ScrollEffects";
import { Closing, Promises, SiteFooter, WhoWeAre, Worries } from "@/components/home/Sections";
import { SiteHeader } from "@/components/home/SiteHeader";
import { Topics } from "@/components/home/Topics";

export default function HomePage() {
  return (
    <div className="home">
      <a className="btn skip" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Worries />
        <WhoWeAre />
        <Topics />
        <Promises />
        <Checklist />
        <Faq />
      </main>
      <Closing />
      <SiteFooter />
      <ScrollEffects />
    </div>
  );
}

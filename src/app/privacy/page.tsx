import type { ReactNode } from "react";
import type { Metadata } from "next";
import { ConsultSection } from "@/features/leads";
import { SITE } from "@/shared/config/site";
import { PageHeader } from "@/shared/ui/PageHeader";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Malaysia Education Advisory collects, uses and protects your personal data.",
  alternates: { canonical: "/privacy" },
};

const contact = SITE.contactEmail
  ? <>email us at <a className="font-bold underline underline-offset-4" href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a></>
  : <>use the consultation form at the bottom of this page</>;

const SECTIONS: { title: string; body: ReactNode }[] = [
  { title: "Who we are", body: <p>Malaysia Education Advisory (&quot;we&quot;) gives advice to students and parents about studying in Malaysia. This notice explains how we handle your personal data, in line with Malaysia&apos;s Personal Data Protection Act 2010 (PDPA).</p> },
  { title: "What we collect", body: <p>When you send the consultation form, we collect your name, email address, phone or WhatsApp number, country and study level, plus anything else you choose to add: your message, and your answers if you used Find your uni. We also note which page you sent the form from. Ticks on the home page checklist stay on your own device; we never see them.</p> },
  { title: "Why we use it", body: <p>Only to reply to you and give you advice about studying in Malaysia. With your permission, we may share your details with a university you want to apply to. We don&apos;t sell your data, and we don&apos;t send you marketing unless you ask for it.</p> },
  { title: "Who can see it", body: <p>Our advisers, and the services that run this website for us: Vercel hosts the website and counts visits, Supabase stores the form data, our email service sends us a copy of each request, and Cloudflare Turnstile may check that a form wasn&apos;t sent by a bot. They may store data outside Malaysia, and they only use it to provide their service to us.</p> },
  { title: "Visitor statistics", body: <p>We use Vercel Web Analytics to count page visits, so we can see which pages are useful. It doesn&apos;t use cookies, and it doesn&apos;t identify you: we see totals such as page views, countries and device types, not who you are.</p> },
  { title: "How long we keep it", body: <p>For as long as we&apos;re helping you, and then for up to two years in case you come back to us. After that, we delete it. You can ask us to delete it sooner.</p> },
  { title: "Your rights", body: <p>You can ask to see the data we hold about you, ask us to correct it, or ask us to stop using it and delete it. To do any of these, {contact}. We&apos;ll reply within 21 days.</p> },
  { title: "Under 18?", body: <p>Many of our visitors are still at school. If you&apos;re under 18, please make sure a parent or guardian knows you&apos;re contacting us. We&apos;re happy to include them in the conversation.</p> },
  { title: "Changes", body: <p>If we change how we use your data, we&apos;ll update this page and the date below.</p> },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader crumbs={[{ label: "Home", href: "/" }, { label: "Privacy policy" }]} label="Privacy" title="Privacy policy" lead="What we collect, why, and what you can ask us to do with it." />
      <section className="pt-[clamp(32px,4vw,56px)] pb-0">
        <div className="wrap">
          <div className="card grid max-w-[820px] gap-9 !p-[clamp(24px,4vw,56px)]">
            {SECTIONS.map(({ title, body }) => (
              <div key={title} className="grid gap-3 text-[17px] leading-relaxed">
                <h2 className="text-[24px]">{title}</h2>
                {body}
              </div>
            ))}
            <p className="text-[15px] text-ink/65">Last updated: 22 December 2026</p>
          </div>
        </div>
      </section>
      <ConsultSection />
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/shared/config/site";

export function SiteFooter() {
  return (
    <footer className="dark">
      <div className="wrap">
        <div><Image src="/logos/logo-d.png" width={190} height={127} alt="Malaysia Education Advisory" /><p>Independent guidance on studying in Malaysia, for students and their parents.</p>
          {(SITE.contactEmail || SITE.whatsappLink) && (
            <p className="contact">
              {SITE.contactEmail && <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>}
              {SITE.whatsappLink && <a href={SITE.whatsappLink} target="_blank" rel="noopener">Chat on WhatsApp</a>}
            </p>
          )}
        </div>
        <div>
          <b>Explore</b>
          <ul>
            <li><Link href="/programs">All programs</Link></li>
            <li><Link href="/universities">All universities</Link></li>
            <li><Link href="/find-your-uni">Find your uni</Link></li>
            <li><Link href="/#who">About us</Link></li>
          </ul>
        </div>
        <div>
          <b>Get started</b>
          <ul>
            <li><a href="#consult">Book a consultation</a></li>
            <li><Link href="/#first">How we work</Link></li>
            <li><Link href="/#faq">Questions</Link></li>
            <li><Link href="/privacy">Privacy policy</Link></li>
          </ul>
        </div>
        <p className="end">© 2026 {SITE.name}</p>
      </div>
    </footer>
  );
}

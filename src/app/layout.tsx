import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SITE } from "@/shared/config/site";
import { SiteFooter } from "@/shared/layout/SiteFooter";
import { SiteHeader } from "@/shared/layout/SiteHeader";
import { WhatsAppButton } from "@/shared/layout/WhatsAppButton";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.name, template: `%s | ${SITE.name}` },
  description: SITE.description,
  openGraph: { siteName: SITE.name, type: "website", locale: "en_MY" },
};

export const viewport: Viewport = { themeColor: "#FFF4E8" };

// Runs before first paint: turns animation on, unless the visitor's device asks for less of it.
const motionScript =
  "document.documentElement.classList.toggle('motion',!matchMedia('(prefers-reduced-motion: reduce)').matches)";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/montserrat-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/dm-serif-display-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>
        <div className="site">
          <a className="btn skip" href="#main">Skip to content</a>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <WhatsAppButton />
          {/* Cookie-free visit counts. Only reports on Vercel; does nothing locally. */}
          <Analytics />
        </div>
      </body>
    </html>
  );
}

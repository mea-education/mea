import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Malaysia Education Advisory",
    template: "%s | Malaysia Education Advisory",
  },
  description:
    "Clear, honest advice on studying in Malaysia, for students and their parents.",
};

export const viewport: Viewport = { themeColor: "#FFF4E8" };

// Runs before first paint: turns animation on, unless the visitor's device asks for less of it.
const motionScript =
  "document.documentElement.classList.toggle('motion',!matchMedia('(prefers-reduced-motion: reduce)').matches)";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/fonts/montserrat-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

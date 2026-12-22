import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE } from "@/shared/config/site";

/* The picture shown when a link to the site is shared (WhatsApp, Facebook, LinkedIn, X).
   Every page uses it unless a page adds its own. */

export const alt = `${SITE.name}: study in Malaysia, skip the confusion.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Each path is written out in full so the build only bundles these five files */
const [serif, serifItalic, sans, sansBold, logo] = await Promise.all([
  readFile(join(process.cwd(), "src/shared/og/fonts/dm-serif-display.ttf")),
  readFile(join(process.cwd(), "src/shared/og/fonts/dm-serif-display-italic.ttf")),
  readFile(join(process.cwd(), "src/shared/og/fonts/montserrat-500.ttf")),
  readFile(join(process.cwd(), "src/shared/og/fonts/montserrat-700.ttf")),
  readFile(join(process.cwd(), "public/logos/logo-f.png")),
]);
const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

const INK = "#141414", CREAM = "#FFF4E8", TOMATO = "#E5412D", GOLD = "#F2B705";
const BUBBLES = [
  { text: "Which course should I pick?", bg: GOLD, color: INK, turn: -4 },
  { text: "Is it safe?", bg: INK, color: CREAM, turn: 5 },
  { text: "What will it really cost?", bg: CREAM, color: INK, turn: -2 },
  { text: "Where will I live?", bg: CREAM, color: INK, turn: -5 },
];

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: CREAM, padding: 60, gap: 48, fontFamily: "Montserrat", color: INK }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <img src={logoSrc} width={340} height={30} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: "DM Serif Display", fontSize: 76, lineHeight: 1.02, letterSpacing: -1 }}>Study in Malaysia.</div>
            <div style={{ fontFamily: "DM Serif Display", fontStyle: "italic", fontSize: 76, lineHeight: 1.1, letterSpacing: -1, color: TOMATO }}>Skip the confusion.</div>
            <div style={{ marginTop: 24, fontSize: 25, lineHeight: 1.45, color: "#5C5650", maxWidth: 620 }}>
              Independent guidance on courses, universities and applications, for students and their parents.
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, fontWeight: 700 }}>
            <div style={{ width: 12, height: 12, borderRadius: 12, background: TOMATO }} />
            Programs · Universities · Find your uni
          </div>
        </div>
        <div style={{ width: 360, borderRadius: 40, background: TOMATO, display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "flex-start", padding: "34px 24px", gap: 10 }}>
          <div style={{ display: "flex", flexDirection: "column", marginBottom: "auto", color: "#fff" }}>
            <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: 1.2, opacity: 0.85, whiteSpace: "nowrap" }}>FROM STUDENTS AND PARENTS</div>
            <div style={{ marginTop: 10, fontFamily: "DM Serif Display", fontSize: 36, lineHeight: 1.05 }}>Real questions, honest answers.</div>
          </div>
          {BUBBLES.map(({ text, bg, color, turn }, i) => (
            <div key={text} style={{ display: "flex", padding: "12px 20px", borderRadius: 999, background: bg, color, fontSize: 19, fontWeight: 700, whiteSpace: "nowrap", transform: `rotate(${turn}deg)`, marginLeft: i % 2 ? 44 : 0 }}>
              {text}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "DM Serif Display", data: serif, style: "normal", weight: 400 },
        { name: "DM Serif Display", data: serifItalic, style: "italic", weight: 400 },
        { name: "Montserrat", data: sans, style: "normal", weight: 500 },
        { name: "Montserrat", data: sansBold, style: "normal", weight: 700 },
      ],
    },
  );
}

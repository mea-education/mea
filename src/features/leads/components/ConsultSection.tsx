import { SITE } from "@/shared/config/site";
import { Check } from "@/shared/ui/icons";
import { ConsultationForm } from "./ConsultationForm";

const POINTS = ["Honest advice on courses and universities", "Help with applications and papers", "Answers for parents, too"];

/** The consultation block at the bottom of every page. The header's "Book a consultation" links here. */
export function ConsultSection({ interest, quiz, title = "Tell us what you're planning", lead }: {
  interest?: string;
  quiz?: Record<string, unknown> | null;
  title?: string;
  lead?: string;
}) {
  return (
    <section id="consult" className="pt-[clamp(32px,4vw,56px)]">
      <div className="inset dark bg-tomato-600 text-white">
        <div className="grid items-start gap-[clamp(32px,5vw,72px)] lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]">
          <div className="lg:sticky lg:top-32">
            <p className="label">Book a consultation</p>
            <h2>{title}</h2>
            <p className="lead opacity-100">{lead ?? "Share a few details and an adviser will get back to you. No pressure, and no promises we can't keep."}</p>
            <ul className="mt-8 grid gap-3.5">
              {POINTS.map((p) => (
                <li key={p} className="flex items-center gap-3 text-lg font-bold">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-cream text-tomato-600"><Check size={18} strokeWidth={3} /></span>
                  {p}
                </li>
              ))}
            </ul>
            {SITE.whatsappLink && (
              <p className="mt-8 text-lg">Prefer to chat? <a href={SITE.whatsappLink} target="_blank" rel="noopener" className="font-bold underline underline-offset-4">Message us on WhatsApp</a></p>
            )}
          </div>
          <div className="rounded-[28px] bg-white p-[clamp(22px,3vw,40px)] text-ink shadow-[0_24px_60px_rgb(20_20_20/.18)]">
            <ConsultationForm interest={interest} quiz={quiz} />
          </div>
        </div>
      </div>
    </section>
  );
}

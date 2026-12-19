import Image from "next/image";
import { AccountLink } from "./AccountLink";
import { CONTACT_LINK, CtaLink } from "./CtaLink";

const WORRIES = ["Which course?", "Which city?", "How much?", "Which papers?", "By when?", "Is it safe?", "Says who?", "Then what?"];

export function Worries() {
  return (
    <section className="ahead">
      <div className="inset dark">
        <p className="label">In your head right now</p>
        <div className="words" id="words">
          {WORRIES.map((w) => <span key={w}>{w}</span>)}
          <span className="yes">It&apos;s a lot. Let&apos;s take them one at a time.</span>
        </div>
      </div>
    </section>
  );
}

const PEOPLE = [
  { title: "Students", text: "Find a course you'll still like in second year.", icon: <><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11.500V17c3 2.500 9 2.500 12 0v-5.500M22 9v6" /></> },
  { title: "Parents", text: "Ask the awkward questions. We'd ask them too.", icon: <path d="M3 11l9-7 9 7M5.500 9.500V20h13V9.500M10 20v-6h4v6" /> },
  { title: "Together", text: "Talk about money early. It makes the rest easier.", icon: <><circle cx="8.500" cy="8" r="3.500" /><path d="M2 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500c2.500.800 4 2.600 4 5.500" /></> },
];

export function WhoWeAre() {
  return (
    <section id="who">
      <div className="wrap">
        <div className="who">
          <div>
            <p className="label">Who we are</p>
            <h2>Moving abroad makes the whole family nervous</h2>
            <p className="lead">Students worry about picking the wrong course. Parents worry about pretty much everything else. Malaysia Education Advisory is here for both.</p>
            <p className="lead">We only cover Malaysia, so we can go into detail. If we don&apos;t know something, we&apos;ll say so.</p>
          </div>
          <div className="brand pop"><Image src="/logos/logo-a.png" width={1000} height={641} alt="Malaysia Education Advisory" /></div>
        </div>
        <div className="three">
          {PEOPLE.map(({ title, text, icon }) => (
            <div key={title} className="card point pop">
              <span className="mini"><svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg></span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const PROMISES = [
  { title: "A place", text: "The university decides who gets in." },
  { title: "A visa", text: "The government decides, and there's no way around that." },
  { title: "A scholarship", text: "Whoever funds it picks who gets it." },
  { title: "A job", text: "That's between you and the employer." },
];

export function Promises() {
  return (
    <section id="honest" style={{ paddingBlock: 0 }}>
      <div className="inset dark">
        <p className="label">Our promise</p>
        <h2>Four things we will never promise you</h2>
        <p className="lead">If someone guarantees you one of these, be careful. It isn&apos;t theirs to give.</p>
        <ol className="gates" id="gates">
          {PROMISES.map(({ title, text }, i) => (
            <li key={title}><span className="num">{i + 1}</span><div className="gate"><strong><span>{title}</span></strong><p>{text}</p></div></li>
          ))}
          <li>
            <span className="num"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l5 5L19 7.500" /></svg></span>
            <div className="gate"><strong><span>The truth? Yes.</span></strong><p>We&apos;ll tell you what we think, even if it&apos;s a no.</p></div>
          </li>
        </ol>
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <section className="join" id="join">
      <div className="inset dark" id="block">
        <p className="chip" style={{ color: "var(--color-ink)", background: "var(--color-cream)", boxShadow: "none" }}><i />Next step</p>
        <h2>{CONTACT_LINK ? "Got a question? Ask us." : "Not sure where to start? Try the list."}</h2>
        <p className="lead">{CONTACT_LINK ? "Tell us who you are, what you want to study, and what's worrying you." : "There are nine things on it, and most are quick to start."}</p>
        <div className="btns"><CtaLink className="btn gold" contactLabel="Message us to start">Start your checklist</CtaLink></div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="dark">
      <div className="wrap">
        <div><Image src="/logos/logo-d.png" width={466} height={312} alt="Malaysia Education Advisory" /><p>Honest advice on studying in Malaysia, for students and their parents.</p></div>
        <div><b>The community</b><ul><li><a href="#who">Who we are</a></li><li><a href="#inside">Topics</a></li><li><a href="#honest">Our promise</a></li></ul></div>
        <div><b>Get started</b><ul><li><a href="#first">Your checklist</a></li><li><a href="#faq">Questions</a></li><li><AccountLink /></li><li><a href="#top">Back to top</a></li></ul></div>
        <p className="end">© 2026 Malaysia Education Advisory</p>
      </div>
    </footer>
  );
}

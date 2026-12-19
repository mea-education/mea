import { Fragment, type CSSProperties } from "react";
import { QUESTIONS, STEPS } from "@/content/home";
import { CtaLink } from "./CtaLink";
import { QuestionBox } from "./QuestionBox";

const HEADLINE = [["Study", "in", "Malaysia."], ["Skip", "the", "confusion."]];

const STATS = [
  { value: 1, text: "country. We only cover Malaysia.", icon: <><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z" /><circle cx="12" cy="9.500" r="2.500" /></> },
  { value: QUESTIONS.length, text: "common questions, with our answers.", icon: <><path d="M4 5h16v11H10l-5 4v-4H4z" /><path d="M8 9.500h8M8 12.500h5" /></> },
  { value: STEPS.reduce((n, s) => n + s.items.length, 0), text: "small things to sort before you apply.", icon: <path d="M4 6l1.500 1.500L8 5M4 12l1.500 1.500L8 11M4 18l1.500 1.500L8 17M12 6.500h8M12 12.500h8M12 18.500h8" /> },
];

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="top">
          <div>
            <p className="chip"><i />For students and their parents</p>
            <h1>
              {HEADLINE.map((row, r) => (
                <Fragment key={r}>
                  {r > 0 && " "}
                  <span className="row">
                    {row.map((word, w) => (
                      <Fragment key={word}>{w > 0 && " "}<span className="w" style={{ "--n": r * 3 + w } as CSSProperties}>{word}</span></Fragment>
                    ))}
                  </span>
                </Fragment>
              ))}
            </h1>
            <p className="lead">We&apos;re a community for people planning to study in Malaysia. Ask us what you&apos;d ask a friend who knows the place.</p>
            <div className="btns">
              <CtaLink className="btn gold" contactLabel="Message us to start">Start your checklist</CtaLink>
              <a className="btn white" href="#honest">Our promise</a>
            </div>
          </div>
          <QuestionBox />
        </div>
        <div className="three">
          {STATS.map(({ value, text, icon }) => (
            <div key={text} className="card stat pop">
              <span className="tile"><svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg></span>
              <b data-to={value}>{value}</b>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

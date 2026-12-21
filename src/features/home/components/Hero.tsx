import Link from "next/link";
import { Fragment, type CSSProperties } from "react";
import type { Catalog } from "@/features/catalog";
import { QUESTION_COUNT } from "@/features/find-uni";
import { QuestionBox } from "./QuestionBox";

const HEADLINE = [["Study", "in", "Malaysia."], ["Skip", "the", "confusion."]];

const ICONS = {
  uni: <><path d="M3 9.500 12 5l9 4.500-9 4.500z" /><path d="M7 11.500V16c0 1.400 2.200 2.500 5 2.500s5-1.100 5-2.500v-4.500M21 9.500V15" /></>,
  book: <><path d="M4 5.500C6.500 4.500 9.500 4.500 12 6c2.500-1.500 5.500-1.500 8-.500v13c-2.500-1-5.500-1-8 .500-2.500-1.500-5.500-1.500-8-.500z" /><path d="M12 6v13.500" /></>,
  target: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r=".800" /></>,
};

function stats({ universities, programs }: Catalog) {
  return [
    { href: "/universities", value: universities.length, text: "universities you can compare side by side.", icon: ICONS.uni },
    { href: "/programs", value: programs.length, text: "programs, each with the universities that offer it.", icon: ICONS.book },
    { href: "/find-your-uni", value: QUESTION_COUNT, text: "quick questions to find the universities that fit you.", icon: ICONS.target },
  ].filter((s) => s.value > 0);
}

export function Hero({ catalog }: { catalog: Catalog }) {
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
            <p className="lead">Independent guidance for students and parents planning to study in Malaysia. Choose the right course, compare universities and apply with confidence.</p>
            <div className="btns">
              <a className="btn" href="#consult">Book a consultation</a>
              <Link className="btn white" href="/find-your-uni">Find your uni</Link>
            </div>
          </div>
          <QuestionBox />
        </div>
        <div className="three">
          {stats(catalog).map(({ href, value, text, icon }) => (
            <Link key={href} href={href} className="card stat pop no-underline transition-transform duration-300 hover:-translate-y-1">
              <span className="tile"><svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg></span>
              <b data-to={value}>{value}</b>
              <p>{text}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

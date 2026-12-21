"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { QUESTIONS } from "@/features/home/content";
import { motionOn } from "@/shared/lib/dom";
import { startPile } from "./pilePhysics";

const EASE = "cubic-bezier(.16,1,.3,1)";

/** The red box of falling questions, and the full-screen answer each one opens. */
export function QuestionBox() {
  const pile = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const thrown = useRef(false);
  const closing = useRef(false);
  const [current, setCurrent] = useState(0);
  const { who, question, answer } = QUESTIONS[current];

  useEffect(() => {
    if (!motionOn() || !pile.current) return;
    const el = pile.current;
    let cancelled = false;
    let stop: (() => void) | undefined;
    /* Bubbles are measured once, so wait (briefly) for the font */
    const fonts = Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]);
    Promise.all([import("matter-js"), fonts])
      .then(([matter]) => {
        if (!cancelled) stop = startPile(matter.default, el, (t) => { thrown.current = t; });
      })
      .catch(() => { /* without physics the bubbles simply stay in rows */ });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  const card = (from: string) => [{ opacity: 0, transform: from }, { opacity: 1, transform: "none" }];
  const lift = () => (matchMedia("(max-width: 700px)").matches ? "translateY(48px)" : "translateY(16px) scale(.97)");

  const open = (i: number) => {
    if (thrown.current) { thrown.current = false; return; }
    const d = dialog.current;
    if (!d) return;
    setCurrent(i);
    d.showModal();
    if (motionOn()) {
      d.animate(card(lift()), { duration: 380, easing: EASE });
      try { d.animate({ opacity: [0, 1] }, { duration: 300, pseudoElement: "::backdrop" }); } catch { /* older browsers */ }
    }
  };

  const close = async () => {
    const d = dialog.current;
    if (!d || closing.current || !d.open) return;
    closing.current = true;
    if (motionOn()) {
      const out = { duration: 200, easing: "ease-in", fill: "forwards" as const, direction: "reverse" as const };
      let fade: Promise<unknown> = Promise.resolve();
      try { fade = d.animate({ opacity: [0, 1] }, { ...out, pseudoElement: "::backdrop" }).finished; } catch { /* older browsers */ }
      await Promise.all([d.animate(card(lift()), out).finished, fade]).catch(() => {});
    }
    d.close();
    d.getAnimations({ subtree: true }).forEach((x) => x.cancel());
    closing.current = false;
  };

  const step = (by: number) => setCurrent((c) => (c + by + QUESTIONS.length) % QUESTIONS.length);

  /* "Ask an adviser": close the answer, then go to the form */
  const ask = async (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    await close();
    document.getElementById("consult")?.scrollIntoView({ behavior: motionOn() ? "smooth" : "auto" });
  };

  const parent = who.toLowerCase().includes("parent");

  return (
    <>
      <div className="box dark">
        <div className="head">
          <span>From students and parents</span>
          <h2>Real questions, honest answers.</h2>
          <p>Tap a question to read what we tell families.</p>
        </div>
        <div className="pile" ref={pile} role="group" aria-label="Questions from students and parents">
          {QUESTIONS.map((q, i) => (
            <button key={q.question} type="button" className="ask" onClick={() => open(i)}>{q.question}</button>
          ))}
        </div>
      </div>
      <dialog
        ref={dialog}
        className="answer"
        aria-labelledby="aq"
        onCancel={(e) => { e.preventDefault(); close(); }}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        <div className="ans">
          <div className="top">
            <span className="who">
              <svg viewBox="0 0 24 24" aria-hidden="true">{parent ? <path d="M3 11l9-7 9 7M5.500 9.500V20h13V9.500M10 20v-6h4v6" /> : <><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11.500V17c3 2.500 9 2.500 12 0v-5.500" /></>}</svg>
              {who}
            </span>
            <span className="count" aria-label={`Question ${current + 1} of ${QUESTIONS.length}`}>{current + 1} / {QUESTIONS.length}</span>
            <button type="button" className="x" aria-label="Close" onClick={close}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
          <div key={current} className="swap" aria-live="polite">
            <h2 id="aq">{question}</h2>
            <p>{answer}</p>
          </div>
          <div className="foot">
            <div className="nav">
              <button type="button" className="btn white" onClick={() => step(-1)} aria-label="Previous question">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
              </button>
              <button type="button" className="btn white" onClick={() => step(1)}>
                Next question<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </button>
            </div>
            <a className="btn" href="#consult" onClick={ask}>Ask an adviser</a>
          </div>
        </div>
      </dialog>
    </>
  );
}

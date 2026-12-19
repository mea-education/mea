"use client";

import { useEffect, useRef, useState } from "react";
import { QUESTIONS } from "@/content/home";
import { motionOn } from "@/lib/dom";
import { startPile } from "./pilePhysics";

const EASE = "cubic-bezier(.6,0,.2,1)";

/** The red box of falling questions, and the full-screen answer each one opens. */
export function QuestionBox() {
  const pile = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const thrown = useRef(false);
  const from = useRef([0, 0]);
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

  const circle = (r: string) => `circle(${r} at ${from.current[0]}px ${from.current[1]}px)`;

  const open = (i: number, el: HTMLElement) => {
    if (thrown.current) { thrown.current = false; return; }
    const r = el.getBoundingClientRect();
    from.current = [r.left + r.width / 2, r.top + r.height / 2];
    setCurrent(i);
    dialog.current?.showModal();
    if (motionOn()) dialog.current?.animate({ clipPath: [circle("0px"), circle("150vmax")] }, { duration: 750, easing: EASE });
  };

  const close = async () => {
    const d = dialog.current;
    if (!d || closing.current) return;
    closing.current = true;
    if (motionOn()) {
      await d.animate({ clipPath: [circle("150vmax"), circle("0px")] }, { duration: 450, easing: EASE, fill: "forwards" }).finished.catch(() => {});
    }
    d.close();
    d.getAnimations().forEach((a) => a.cancel());
    closing.current = false;
  };

  return (
    <>
      <div className="box dark">
        <p>Go on, throw them around. Tap one to read the answer.</p>
        <div className="pile" ref={pile} role="group" aria-label="Questions from students and parents">
          {QUESTIONS.map((q, i) => (
            <button key={q.question} type="button" className="ask" onClick={(e) => open(i, e.currentTarget)}>{q.question}</button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className="dark" aria-labelledby="aq" onCancel={(e) => { e.preventDefault(); close(); }}>
        <div className="in">
          <div className="bar2"><span>{who}</span><button type="button" className="btn" onClick={close}>Close</button></div>
          <div key={current} className="swap"><h2 id="aq">{question}</h2><p>{answer}</p></div>
          <button type="button" className="btn gold" onClick={() => setCurrent((current + 1) % QUESTIONS.length)}>Next question</button>
        </div>
      </dialog>
    </>
  );
}

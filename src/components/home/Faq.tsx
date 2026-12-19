"use client";

import { useState } from "react";
import { QUESTIONS, type Question } from "@/content/home";

function Item({ question, answer, id }: Question & { id: string }) {
  const [open, setOpen] = useState(false);
  return (
    <li>
      <h3><button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}><span>{question}</span><i /></button></h3>
      <div className={open ? "fold open" : "fold"} id={id}><p>{answer}</p></div>
    </li>
  );
}

export function Faq() {
  return (
    <section id="faq" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <p className="label">Questions</p>
        <h2>What people ask first</h2>
        <p className="lead">These are the ten from the red box, in case you&apos;d rather just read them.</p>
        <ul className="card faq">{QUESTIONS.map((q, i) => <Item key={q.question} {...q} id={`f${i}`} />)}</ul>
      </div>
    </section>
  );
}

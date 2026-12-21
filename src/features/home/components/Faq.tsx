"use client";

import { useState } from "react";
import { FAQS, type Faq as FaqItem } from "@/features/home/content";

function Item({ question, answer, id }: FaqItem & { id: string }) {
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
        <h2>Common questions</h2>
        <p className="lead">Practical answers about universities, costs, visas and how we work.</p>
        <ul className="card faq">{FAQS.map((q, i) => <Item key={q.question} {...q} id={`f${i}`} />)}</ul>
      </div>
    </section>
  );
}

"use client";

import { useSyncExternalStore, type CSSProperties } from "react";
import { STEPS } from "@/features/home/content";
import { motionOn } from "@/shared/lib/dom";

/* Ticks live in localStorage, with a copy in memory for browsers that block it. */
const KEY = "mea-checklist";
let memory = "{}";
const listeners = new Set<() => void>();
const read = () => {
  try { return localStorage.getItem(KEY) ?? memory; } catch { return memory; }
};
const write = (value: string) => {
  memory = value;
  try { localStorage.setItem(KEY, value); } catch { /* memory still has it */ }
  listeners.forEach((l) => l());
};
const subscribe = (l: () => void) => {
  listeners.add(l);
  addEventListener("storage", l);
  return () => { listeners.delete(l); removeEventListener("storage", l); };
};
const parse = (raw: string): Record<string, boolean> => {
  try { return JSON.parse(raw) || {}; } catch { return {}; }
};

const IDS = STEPS.flatMap((step) => step.items.map((item) => item.id));
const CONFETTI = ["#E5412D", "#F2B705", "#FFF4E8", "#141414"];

function burst(el: HTMLElement, n: number) {
  if (!motionOn()) return;
  const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  for (let i = 0; i < n; i++) {
    const b = document.createElement("i");
    b.className = "bit";
    b.style.background = CONFETTI[i % CONFETTI.length];
    document.body.append(b);
    const a = Math.random() * Math.PI * 2, d = 60 + Math.random() * (n > 20 ? 520 : 130);
    const dx = Math.cos(a) * d, dy = Math.sin(a) * d - 80, s = Math.random() * 900;
    b.animate([
      { transform: `translate(${x}px,${y}px) rotate(0deg) scale(.3)` },
      { transform: `translate(${x + dx}px,${y + dy}px) rotate(${s}deg) scale(1)`, offset: 0.45, easing: "cubic-bezier(.5,0,1,.6)" },
      { transform: `translate(${x + dx * 1.25}px,${y + dy + 420}px) rotate(${s * 2}deg) scale(.6)`, opacity: 0 },
    ], { duration: 1100 + Math.random() * 700, easing: "cubic-bezier(.1,.8,.3,1)" }).onfinish = () => b.remove();
  }
}

const ACCENTS = ["var(--color-tomato)", "var(--color-gold)", "var(--color-ink)"];
const NEVER = ["A place", "A visa", "A scholarship", "A job"];

/** "How we work": the three steps with a saved checklist, and what we will never promise. */
export function HowWeWork() {
  const done = parse(useSyncExternalStore(subscribe, read, () => "{}"));
  const count = IDS.filter((id) => done[id]).length;

  const toggle = (id: string, box: HTMLInputElement) => {
    const next = { ...done, [id]: box.checked };
    write(JSON.stringify(next));
    if (box.checked) burst(box, IDS.every((k) => next[k]) ? 120 : 12);
  };

  return (
    <section id="first">
      <div className="wrap">
        <p className="label">How we work</p>
        <h2>Three things to sort before you apply</h2>
        <p className="lead">We go through these with every family. Tick them off as you go. Your ticks are saved on this device only.</p>
        <ol className="steps">
          {STEPS.map(({ title, line, items }, s) => (
            <li key={title} className="card step pop" style={{ "--accent": ACCENTS[s % ACCENTS.length] } as CSSProperties}>
              <span className="n"><i>{String(s + 1).padStart(2, "0")}</i>Step {s + 1} of {STEPS.length}</span>
              <h3>{title}</h3>
              <p>{line}</p>
              <div className="ticks">
                {items.map(({ id, text }) => (
                  <label key={id} className="tick">
                    <input type="checkbox" id={id} checked={!!done[id]} onChange={(e) => toggle(id, e.currentTarget)} />
                    <span>{text}</span>
                  </label>
                ))}
              </div>
            </li>
          ))}
        </ol>
        <div className="card total">
          <span aria-live="polite">{count === IDS.length ? "All sorted. Nice work." : `${count} of ${IDS.length} sorted`}</span>
          <span className="track" aria-hidden="true"><i style={{ width: `${(count / IDS.length) * 100}%` }} /></span>
        </div>
        <div className="card honest" id="honest">
          <div>
            <h3>What we will never promise</h3>
            <p>Universities decide on places, the government decides on visas, funders choose scholarship winners and employers choose who they hire. If anyone guarantees you one of these, be careful. What we do promise is an honest opinion, even when the answer is no.</p>
          </div>
          <ul className="nots" aria-label="Things no adviser can promise">
            {NEVER.map((n) => <li key={n}>{n}</li>)}
            <li className="yes"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500" /></svg>An honest answer</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

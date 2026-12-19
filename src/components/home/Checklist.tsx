"use client";

import { useSyncExternalStore, type CSSProperties } from "react";
import { STEPS } from "@/content/home";
import { motionOn } from "@/lib/dom";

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

const IDS = STEPS.flatMap((step, s) => step.items.map((_, i) => `s${s}-${i}`));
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

export function Checklist() {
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
        <p className="label">Before you apply</p>
        <h2>Sort three things first</h2>
        <p className="lead">Start at the top and tick things off as you go. Your ticks stay saved on this device.</p>
        <ol className="steps" id="steps">
          {STEPS.map(({ title, line, items }, s) => (
            <li key={title} style={{ "--i": s } as CSSProperties}>
              <div className={s === 1 ? "sheet" : "sheet dark"}>
                <div className="l"><div><h3>{title}</h3><p>{line}</p></div><span className="n">Step {s + 1} of {STEPS.length}</span></div>
                <div className="ticks">
                  {items.map((text, i) => {
                    const id = `s${s}-${i}`;
                    return (
                      <label key={id} className="tick">
                        <input type="checkbox" id={id} checked={!!done[id]} onChange={(e) => toggle(id, e.currentTarget)} />
                        <span>{text}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </li>
          ))}
        </ol>
        <div className="card total">
          <span aria-live="polite">{count === IDS.length ? "All sorted. Nice work." : `${count} of ${IDS.length} sorted`}</span>
          <span className="track" aria-hidden="true"><i style={{ width: `${(count / IDS.length) * 100}%` }} /></span>
        </div>
      </div>
    </section>
  );
}

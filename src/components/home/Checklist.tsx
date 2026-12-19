"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { STEPS } from "@/content/home";
import { addTicks, loadTicks, removeTick } from "@/lib/checklist";
import { motionOn } from "@/lib/dom";
import { getSupabase } from "@/lib/supabase";

/* Logged out: ticks live in localStorage, with a copy in memory for browsers that block it. */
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
const guestTicks = () => { const done = parse(read()); return IDS.filter((id) => done[id]); };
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

type Account = { userId: string; ticks: Set<string> };

export function Checklist() {
  const guest = parse(useSyncExternalStore(subscribe, read, () => "{}"));
  const [account, setAccount] = useState<Account | null>(null);
  const [problem, setProblem] = useState("");
  const saving = useRef(Promise.resolve());
  const isDone = (id: string) => (account ? account.ticks.has(id) : !!guest[id]);
  const count = IDS.filter(isDone).length;

  /* Logged in: use the account's ticks, and move any made on this device into the account. */
  useEffect(() => {
    const db = getSupabase();
    if (!db) return;
    let active = true;
    (async () => {
      const { data: { session } } = await db.auth.getSession();
      if (!active) return;
      if (!session) return setAccount(null);
      const userId = session.user.id;
      const ticks = await loadTicks(db, userId);
      /* Loop, in case something is ticked while the last batch is being saved */
      for (;;) {
        if (!active) return;
        const extra = guestTicks().filter((id) => !ticks.has(id));
        if (!extra.length) break;
        await addTicks(db, userId, extra);
        extra.forEach((id) => ticks.add(id));
      }
      setAccount({ userId, ticks });
      write("{}");
    })().catch(() => {
      if (active) setProblem("We couldn't load your saved checklist. Your ticks will stay on this device for now.");
    });
    return () => { active = false; };
  }, []);

  const setTick = (id: string, on: boolean) =>
    setAccount((a) => {
      if (!a) return a;
      const ticks = new Set(a.ticks);
      if (on) ticks.add(id); else ticks.delete(id);
      return { ...a, ticks };
    });

  const toggle = (id: string, box: HTMLInputElement) => {
    const on = box.checked;
    if (on) burst(box, IDS.every((k) => k === id || isDone(k)) ? 120 : 12);
    if (!account) return write(JSON.stringify({ ...guest, [id]: on }));

    setTick(id, on);
    setProblem("");
    /* One save at a time, so a quick tick and untick arrive in order */
    saving.current = saving.current.then(async () => {
      try {
        const db = getSupabase()!;
        await (on ? addTicks(db, account.userId, [id]) : removeTick(db, account.userId, id));
      } catch {
        setTick(id, !on);
        setProblem("We couldn't save that. Check your internet and try again.");
      }
    });
  };

  return (
    <section id="first">
      <div className="wrap">
        <p className="label">Before you apply</p>
        <h2>Sort three things first</h2>
        <p className="lead">Start at the top and tick things off as you go. {account ? "Your ticks are saved to your account." : "Your ticks stay saved on this device."}</p>
        <ol className="steps" id="steps">
          {STEPS.map(({ title, line, items }, s) => (
            <li key={title} style={{ "--i": s } as CSSProperties}>
              <div className={s === 1 ? "sheet" : "sheet dark"}>
                <div className="l"><div><h3>{title}</h3><p>{line}</p></div><span className="n">Step {s + 1} of {STEPS.length}</span></div>
                <div className="ticks">
                  {items.map(({ id, text }) => (
                      <label key={id} className="tick">
                        <input type="checkbox" id={id} checked={isDone(id)} onChange={(e) => toggle(id, e.currentTarget)} />
                        <span>{text}</span>
                      </label>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
        <div className="card total">
          <span aria-live="polite">{count === IDS.length ? "All sorted. Nice work." : `${count} of ${IDS.length} sorted`}</span>
          <span className="track" aria-hidden="true"><i style={{ width: `${(count / IDS.length) * 100}%` }} /></span>
        </div>
        <p className={problem ? "lead" : undefined} role="status">{problem}</p>
      </div>
    </section>
  );
}

"use client";

import { useEffect } from "react";
import { clamp, motionOn } from "@/lib/dom";

/** Scroll-driven motion for the whole home page. Renders nothing; it styles the sections directly. */
export function ScrollEffects() {
  useEffect(() => {
    if (!motionOn()) return;
    const $ = (s: string) => document.querySelector<HTMLElement>(s)!;
    const $$ = (s: string) => [...document.querySelectorAll<HTMLElement>(s)];
    const stop = new AbortController();
    const { signal } = stop;

    const bar = $("#progress"), words = $$("#words span"), panel = $("#words"), cards = $$("#steps>li");
    const gates = $$("#gates li"), list = $("#gates"), block = $("#block"), join = $("#join");
    let frame = 0;
    const draw = () => {
      frame = 0;
      const vh = innerHeight;
      bar.style.transform = `translateX(${(clamp(scrollY / (document.documentElement.scrollHeight - vh)) - 1) * 100}%)`;
      /* questions light up one by one, and are all lit by the time the panel is centred */
      let r = panel.getBoundingClientRect();
      const p = clamp((vh * 0.92 - r.top) / (vh * 0.3 + r.height * 0.5));
      words.forEach((s, i) => s.style.setProperty("--s", String(clamp(p * (words.length + 1) - i))));
      /* promises cross out as each row comes up the screen */
      gates.forEach((g) => g.style.setProperty("--s", String(clamp((vh * 0.78 - g.getBoundingClientRect().top) / (vh * 0.2)))));
      r = list.getBoundingClientRect();
      list.style.setProperty("--line", String(clamp((vh * 0.7 - r.top) / r.height)));
      cards.forEach((c, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const me = c.getBoundingClientRect();
        (c.firstElementChild as HTMLElement).style.transform = `scale(${1 - 0.06 * clamp((me.bottom - next.getBoundingClientRect().top + 20) / me.height)})`;
      });
      block.style.transform = `scale(${0.8 + 0.2 * clamp((vh - join.getBoundingClientRect().top) / (vh * 0.55))})`;
    };
    addEventListener("scroll", () => { frame ||= requestAnimationFrame(draw); }, { passive: true, signal });
    addEventListener("resize", draw, { signal });
    draw();

    /* cards arrive once; numbers count up */
    const count = (el: HTMLElement) => {
      const to = Number(el.dataset.to), t0 = performance.now();
      const go = (t: number) => {
        const k = clamp((t - t0) / 900);
        el.textContent = String(Math.round(to * (1 - (1 - k) ** 3)));
        if (k < 1) requestAnimationFrame(go);
      };
      requestAnimationFrame(go);
    };
    const popSeen = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      popSeen.unobserve(e.target);
      e.target.classList.add("seen");
      const n = e.target.querySelector<HTMLElement>("[data-to]");
      if (n) count(n);
      setTimeout(() => e.target.classList.add("done"), 1300);
    }), { threshold: 0.15 });
    $$(".pop:not(.seen)").forEach((p) => {
      const group = [...p.parentElement!.children].filter((x) => x.classList.contains("pop"));
      p.style.setProperty("--d", String(group.indexOf(p)));
      popSeen.observe(p);
    });
    /* moving scenes only run while they are on screen */
    const sceneSeen = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle("live", e.isIntersecting)), { threshold: 0.2 });
    $$(".scene").forEach((s) => sceneSeen.observe(s));

    return () => {
      stop.abort();
      cancelAnimationFrame(frame);
      popSeen.disconnect();
      sceneSeen.disconnect();
    };
  }, []);

  return null;
}

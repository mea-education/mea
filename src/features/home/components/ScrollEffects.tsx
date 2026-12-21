"use client";

import { useEffect } from "react";
import { clamp, motionOn } from "@/shared/lib/dom";

/** Scroll-driven motion for the whole home page. Renders nothing; it styles the sections directly. */
export function ScrollEffects() {
  useEffect(() => {
    if (!motionOn()) return;
    const $$ = (s: string) => [...document.querySelectorAll<HTMLElement>(s)];
    const stop = new AbortController();
    const { signal } = stop;

    const join = document.getElementById("consult"), block = join?.querySelector<HTMLElement>(".inset");
    let frame = 0;
    /* the consultation panel settles into place as it comes up the screen */
    const draw = () => {
      frame = 0;
      if (join && block) block.style.transform = `scale(${0.95 + 0.05 * clamp((innerHeight - join.getBoundingClientRect().top) / (innerHeight * 0.55))})`;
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

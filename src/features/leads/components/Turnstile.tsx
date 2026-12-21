"use client";

import { useEffect, useRef } from "react";

type TurnstileApi = { render: (el: HTMLElement, opts: object) => string; reset: (id: string) => void; remove: (id: string) => void };
declare global { interface Window { turnstile?: TurnstileApi } }

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
const SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

let loading: Promise<void> | null = null;
const load = () => (loading ??= new Promise<void>((resolve, reject) => {
  const s = Object.assign(document.createElement("script"), { src: SRC, async: true, onload: () => resolve(), onerror: reject });
  document.head.append(s);
}));

/** Cloudflare Turnstile spam check. Renders nothing until NEXT_PUBLIC_TURNSTILE_SITE_KEY is set. */
export function Turnstile({ resetKey }: { resetKey: unknown }) {
  const box = useRef<HTMLDivElement>(null);
  const id = useRef<string | null>(null);

  useEffect(() => {
    if (!SITE_KEY) return;
    let cancelled = false;
    load().then(() => {
      if (!cancelled && box.current && window.turnstile) id.current = window.turnstile.render(box.current, { sitekey: SITE_KEY });
    }).catch(() => {});
    return () => {
      cancelled = true;
      if (id.current) window.turnstile?.remove(id.current);
      id.current = null;
    };
  }, []);

  /* A token works once, so get a new one after each try */
  useEffect(() => { if (id.current) window.turnstile?.reset(id.current); }, [resetKey]);

  return SITE_KEY ? <div ref={box} className="min-h-[65px]" /> : null;
}

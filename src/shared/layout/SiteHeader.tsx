"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/shared/config/site";
import { clamp } from "@/shared/lib/dom";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("");
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const progress = useRef<HTMLSpanElement>(null);

  /* Reading progress, and (on the home page, where the sections are) which section you are in */
  useEffect(() => {
    let frame = 0;
    const draw = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (progress.current) progress.current.style.transform = `translateX(${(clamp(max > 0 ? scrollY / max : 0) - 1) * 100}%)`;
      let on = "";
      for (const { id } of NAV) {
        const r = document.getElementById(id)?.getBoundingClientRect();
        if (r && r.top < innerHeight * 0.45 && r.bottom > innerHeight * 0.3) on = id;
      }
      setSection(on);
    };
    draw();
    const queue = () => { frame ||= requestAnimationFrame(draw); };
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      cancelAnimationFrame(frame);
    };
  }, []);

  /* Escape or a click elsewhere closes the menu */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menu.current?.focus();
    };
    const onClick = (e: MouseEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  return (
    <header ref={header}>
      <div className="bar">
        <Link href="/" aria-label="Malaysia Education Advisory, home">
          <Image className="long" src="/logos/logo-f.png" width={1000} height={87} alt="" loading="eager" />
        </Link>
        <button ref={menu} type="button" className="btn ink" id="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="nav" aria-label="Main" className={open ? "open" : undefined} onClick={(e) => { if ((e.target as Element).closest("a")) setOpen(false); }}>
          {NAV.map(({ id, label }) => (
            <Link key={id} href={`/#${id}`} aria-current={section === id ? "true" : undefined}>{label}</Link>
          ))}
          <a className="btn" href="#consult">Book a consultation</a>
        </nav>
      </div>
      <div className="prog" aria-hidden="true"><span ref={progress} /></div>
    </header>
  );
}

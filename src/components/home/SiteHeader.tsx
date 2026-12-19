"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AccountLink } from "./AccountLink";
import { CtaLink } from "./CtaLink";

const LINKS = [
  { id: "who", label: "Who we are" },
  { id: "inside", label: "Topics" },
  { id: "honest", label: "Our promise" },
  { id: "faq", label: "Questions" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("");
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);

  /* Show which section you are in */
  useEffect(() => {
    const mark = () => {
      let on = "";
      for (const { id } of LINKS) {
        const r = document.getElementById(id)?.getBoundingClientRect();
        if (r && r.top < innerHeight * 0.45 && r.bottom > innerHeight * 0.3) on = id;
      }
      setSection(on);
    };
    mark();
    addEventListener("scroll", mark, { passive: true });
    return () => removeEventListener("scroll", mark);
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
        <a href="#top" aria-label="Malaysia Education Advisory, back to top">
          <Image className="long" src="/logos/logo-f.png" width={1000} height={87} alt="Malaysia Education Advisory" loading="eager" />
          <Image className="stack" src="/logos/logo-b.png" width={480} height={318} alt="Malaysia Education Advisory" loading="eager" />
        </a>
        <button ref={menu} type="button" className="btn" id="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="nav" aria-label="Main" className={open ? "open" : undefined} onClick={(e) => { if ((e.target as Element).closest("a")) setOpen(false); }}>
          {LINKS.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={section === id ? "true" : undefined}>{label}</a>
          ))}
          <AccountLink />
          <CtaLink className="btn" contactLabel="Message us">Start here</CtaLink>
        </nav>
      </div>
      <div className="prog" aria-hidden="true"><span id="progress" /></div>
    </header>
  );
}

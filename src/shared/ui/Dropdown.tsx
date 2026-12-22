"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, Chevron } from "./icons";

/** `short` is shown in the closed box when space is tight; the open list always shows `label`. */
export type DropdownOption = { value: string; label: string; short?: string };

type Props = {
  /** Put on the button, so a <label htmlFor> points at it */
  id?: string;
  /** Sent with the form through a hidden input */
  name?: string;
  /** Accessible name, when there is no visible <label> */
  label?: string;
  options: DropdownOption[];
  /** Shown when no option is chosen */
  placeholder?: string;
  /** Uncontrolled: the starting value */
  defaultValue?: string;
  /** Controlled: the value, and what to do when it changes */
  value?: string;
  onChange?: (value: string) => void;
  invalid?: boolean;
  describedBy?: string;
  className?: string;
};

/**
 * A select in the site's style: a button that opens a list.
 * Works like a native select from the keyboard: arrows, Home, End, Enter, Space, Escape and typing a letter.
 */
export function Dropdown({ id, name, label, options, placeholder = "", defaultValue = "", value: controlled, onChange, invalid, describedBy, className = "" }: Props) {
  const [own, setOwn] = useState(defaultValue);
  const value = controlled ?? own;
  const setValue = (next: string) => {
    if (next === value) return;
    if (controlled === undefined) setOwn(next);
    onChange?.(next);
  };
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", at: 0 });
  const listId = useId();
  const buttonId = id ?? `${listId}-button`;
  const optionId = (i: number) => `${listId}-o${i}`;
  const selected = options.findIndex((o) => o.value === value);

  const show = (at = selected >= 0 ? selected : 0) => { setActive(at); setOpen(true); };
  const choose = (i: number) => { setValue(options[i].value); setOpen(false); };

  /* close when clicking anywhere else */
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  /* keep the highlighted option in view */
  useEffect(() => {
    if (open) list.current?.querySelector(`#${CSS.escape(optionId(active))}`)?.scrollIntoView({ block: "nearest" });
  });

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1;
    const move = (to: number) => { e.preventDefault(); if (open) setActive(Math.max(0, Math.min(last, to))); else show(); };
    switch (e.key) {
      case "ArrowDown": return move(active + 1);
      case "ArrowUp": return move(active - 1);
      case "Home": return move(0);
      case "End": return move(last);
      case "Enter":
      case " ":
        e.preventDefault();
        if (open) choose(active); else show();
        return;
      case "Escape":
        if (open) { e.preventDefault(); setOpen(false); }
        return;
      case "Tab":
        setOpen(false);
        return;
    }
    /* typing a letter jumps to the first option that starts with it */
    if (e.key.length === 1 && !e.altKey && !e.ctrlKey && !e.metaKey) {
      const now = Date.now();
      typed.current = { text: (now - typed.current.at < 600 ? typed.current.text : "") + e.key.toLowerCase(), at: now };
      const hit = options.findIndex((o) => o.label.toLowerCase().startsWith(typed.current.text));
      if (hit >= 0) { if (open) setActive(hit); else setValue(options[hit].value); }
    }
  };

  return (
    <div ref={root} className="relative">
      {name && <input type="hidden" name={name} value={value} />}
      <button
        id={buttonId}
        aria-label={label}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? optionId(active) : undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKey}
        className={`${className} flex items-center justify-between gap-3 pr-4 text-left ${open ? "border-ink" : ""}`}
      >
        <span className={`truncate ${selected >= 0 ? "" : "text-ink/60"}`} title={selected >= 0 ? options[selected].label : undefined}>
          {selected >= 0 ? (options[selected].short ?? options[selected].label) : placeholder}
        </span>
        <Chevron size={20} className={`shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <ul
        ref={list}
        id={listId}
        role="listbox"
        tabIndex={-1}
        aria-labelledby={buttonId}
        hidden={!open}
        className="absolute top-[calc(100%+8px)] left-0 z-30 max-h-72 w-max max-w-[min(340px,calc(100vw-40px))] min-w-full overflow-auto rounded-2xl border border-line bg-white p-1.5 shadow-[0_18px_40px_rgb(20_20_20/.14)]"
      >
        {options.map((o, i) => {
          const isSelected = o.value === value;
          return (
            <li
              key={o.value}
              id={optionId(i)}
              role="option"
              aria-selected={isSelected}
              onPointerMove={() => setActive(i)}
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => choose(i)}
              className={`flex min-h-12 cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-[16px] font-semibold ${i === active ? "bg-cream" : ""} ${isSelected ? "text-tomato-700" : "text-ink"}`}
            >
              {o.label}
              {isSelected && <Check size={18} strokeWidth={3} className="shrink-0" />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

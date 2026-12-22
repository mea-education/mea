import type { InputHTMLAttributes } from "react";
import { filterInput } from "./fields";
import { Search } from "./icons";

export function SearchBox({ label, className = "", ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className={`relative block ${className}`}>
      <span className="sr-only">{label}</span>
      <Search size={18} className="pointer-events-none absolute top-1/2 left-5 -translate-y-1/2 text-ink/65" />
      <input type="search" {...props} className={`${filterInput} pl-12`} />
    </label>
  );
}

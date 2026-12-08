import { useId, useMemo, useState } from "react";

import type { Product } from "@/data/products";
import { searchProducts } from "@/lib/catalog";
import { cn } from "@/lib/utils";

import { mad } from "../common/Price";
import { getPrice } from "@/lib/catalog";

interface RefAutocompleteProps {
  value: Product | null;
  onSelect: (p: Product) => void;
  label: string;
  autoFocus?: boolean;
}

/** Reference / name combobox for the quick-order table (keyboard: ↑ ↓ Entrée Échap). */
export function RefAutocomplete({ value, onSelect, label, autoFocus }: RefAutocompleteProps) {
  const id = useId();
  const [text, setText] = useState(value ? value.reference : "");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const results = useMemo(() => (text.trim().length >= 2 ? searchProducts(text, "ma", 6) : []), [text]);

  const pick = (p: Product) => {
    onSelect(p);
    setText(p.reference);
    setOpen(false);
  };

  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">{label}</label>
      <input
        id={id}
        value={text}
        autoFocus={autoFocus}
        autoComplete="off"
        role="combobox"
        aria-expanded={open && results.length > 0}
        aria-controls={`${id}-list`}
        aria-activedescendant={open && results[active] ? `${id}-${active}` : undefined}
        placeholder="Référence ou nom"
        onChange={(e) => {
          setText(e.target.value);
          setOpen(true);
          setActive(0);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => window.setTimeout(() => setOpen(false), 120)}
        onKeyDown={(e) => {
          if (!results.length) return;
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setActive((i) => (i + 1) % results.length);
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((i) => (i - 1 + results.length) % results.length);
          } else if (e.key === "Enter") {
            e.preventDefault();
            const p = results[active];
            if (p) pick(p);
          } else if (e.key === "Escape") setOpen(false);
        }}
        className="h-11 w-full rounded-full border border-sn-sand-dark bg-white px-4 font-mono text-sm outline-none focus:border-sn-navy focus-visible:ring-2 focus-visible:ring-sn-cyan/40"
      />
      {open && results.length > 0 && (
        <ul id={`${id}-list`} role="listbox" className="absolute inset-x-0 top-12 z-30 overflow-hidden rounded-[20px] border border-sn-sand-dark bg-sn-sand-light p-1.5 shadow-xl">
          {results.map((p, i) => (
            <li
              key={p.slug}
              id={`${id}-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => {
                e.preventDefault();
                pick(p);
              }}
              onMouseEnter={() => setActive(i)}
              className={cn("flex cursor-pointer items-center justify-between gap-3 rounded-2xl px-3 py-2 text-sm", i === active && "bg-sn-sand-dark/70")}
            >
              <span className="min-w-0">
                <span className="block font-mono text-xs text-sn-ink/60">{p.reference}</span>
                <span className="block truncate font-medium">{p.name}</span>
              </span>
              <span className="sn-num shrink-0 text-sn-ink/70">{mad(getPrice(p, "ma")?.final ?? 0)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

import { Check, ChevronDown } from "lucide-react";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface FilterPillProps<T extends string> {
  label: string;
  options: { value: T; label: string; count?: number }[];
  selected: T[];
  onChange: (next: T[]) => void;
}

/** Pill opening a popover of checkable options; shows how many are selected. */
export function FilterPill<T extends string>({ label, options, selected, onChange }: FilterPillProps<T>) {
  const toggle = (v: T) => onChange(selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v]);
  const active = selected.length > 0;
  return (
    <Popover>
      <PopoverTrigger
        className={cn(
          "inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sn-cyan",
          active ? "border-sn-navy bg-sn-navy text-white" : "border-sn-sand-dark bg-sn-sand-light text-sn-ink hover:border-sn-navy/40",
        )}
      >
        {label}
        {active && <span className="sn-num grid size-5 place-items-center rounded-full bg-sn-cyan text-[0.7rem] text-sn-navy-deep">{selected.length}</span>}
        <ChevronDown className="size-4 opacity-70" />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-72 rounded-[24px] border-sn-sand-dark bg-sn-sand-light p-2 shadow-xl">
        <ul role="group" aria-label={label}>
          {options.map((o) => {
            const on = selected.includes(o.value);
            return (
              <li key={o.value}>
                <button
                  type="button"
                  role="menuitemcheckbox"
                  aria-checked={on}
                  onClick={() => toggle(o.value)}
                  className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm hover:bg-sn-sand-dark/60"
                >
                  <span className={cn("grid size-5 place-items-center rounded-md border", on ? "border-sn-navy bg-sn-navy text-white" : "border-sn-ink/25")}>
                    {on && <Check className="size-3.5" />}
                  </span>
                  <span className="flex-1">{o.label}</span>
                  {o.count !== undefined && <span className="sn-num text-xs text-sn-ink/50">{o.count}</span>}
                </button>
              </li>
            );
          })}
        </ul>
        {active && (
          <button type="button" onClick={() => onChange([])} className="mt-1 w-full rounded-2xl px-3 py-2 text-left text-sm font-semibold text-sn-navy hover:bg-sn-sand-dark/60">
            Effacer
          </button>
        )}
      </PopoverContent>
    </Popover>
  );
}

/** On/off pill (offers, new products, in stock). */
export function TogglePill({ label, on, onChange }: { label: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => onChange(!on)}
      className={cn(
        "inline-flex h-11 shrink-0 items-center rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sn-cyan",
        on ? "border-sn-navy bg-sn-navy text-white" : "border-sn-sand-dark bg-sn-sand-light text-sn-ink hover:border-sn-navy/40",
      )}
    >
      {label}
    </button>
  );
}

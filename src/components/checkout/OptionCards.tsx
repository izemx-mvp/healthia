import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface Option {
  id: string;
  label: string;
  description: string;
  meta?: string;
}

/** Radio group rendered as cards (delivery and payment steps). */
export function OptionCards({
  name,
  legend,
  options,
  value,
  onChange,
  icon,
}: {
  name: string;
  legend: string;
  options: Option[];
  value: string;
  onChange: (id: string) => void;
  icon: (id: string) => ReactNode;
}) {
  return (
    <fieldset>
      <legend className="sr-only">{legend}</legend>
      <div className="grid gap-3">
        {options.map((o) => {
          const on = o.id === value;
          return (
            <label
              key={o.id}
              className={cn(
                "flex cursor-pointer items-start gap-4 rounded-2xl border-2 bg-card p-5 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                on ? "border-primary" : "border-border hover:border-brand-secondary/40",
              )}
            >
              <input type="radio" name={name} value={o.id} checked={on} onChange={() => onChange(o.id)} className="sr-only" />
              <span className={cn("flex size-11 shrink-0 items-center justify-center rounded-xl", on ? "bg-primary text-white" : "bg-brand-tint text-brand-secondary")}>
                {icon(o.id)}
              </span>
              <span className="flex-1">
                <span className="flex items-center justify-between gap-3">
                  <span className="font-semibold text-primary">{o.label}</span>
                  {o.meta && <span className="text-xs font-semibold text-brand-secondary">{o.meta}</span>}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">{o.description}</span>
              </span>
              <span className={cn("mt-1 size-5 shrink-0 rounded-full border-2", on ? "border-[6px] border-primary" : "border-input")} aria-hidden />
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

import * as Dialog from "@radix-ui/react-dialog";
import { SlidersHorizontal, X } from "lucide-react";

import type { CatalogFilters } from "@/lib/catalog";
import { cn } from "@/lib/utils";

import { filterOptions } from "../../lib/catalog-search";

interface FilterSheetProps {
  filters: CatalogFilters;
  onChange: (f: CatalogFilters) => void;
  activeCount: number;
  resultCount: number;
}

function Chips<T extends string>({ title, options, selected, onToggle }: { title: string; options: { value: T; label: string }[]; selected: T[]; onToggle: (v: T) => void }) {
  return (
    <fieldset className="mt-6">
      <legend className="sn-eyebrow text-sn-navy">{title}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => {
          const on = selected.includes(o.value);
          return (
            <button
              key={o.value}
              type="button"
              aria-pressed={on}
              onClick={() => onToggle(o.value)}
              className={cn("h-10 rounded-full border px-4 text-sm font-medium", on ? "border-sn-navy bg-sn-navy text-white" : "border-sn-sand-dark bg-sn-sand-light")}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

const toggleIn = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

/** Mobile bottom sheet with every filter. */
export function FilterSheet({ filters: f, onChange, activeCount, resultCount }: FilterSheetProps) {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-sn-navy px-4 text-sm font-semibold text-white md:hidden">
        <SlidersHorizontal className="size-4" /> Filtres
        {activeCount > 0 && <span className="sn-num grid size-5 place-items-center rounded-full bg-sn-cyan text-[0.7rem] text-sn-navy-deep">{activeCount}</span>}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-sn-navy-deep/45 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-x-0 bottom-0 z-[91] max-h-[85dvh] overflow-y-auto rounded-t-[32px] bg-sn-sand px-6 pb-6 pt-3 data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom data-[state=open]:duration-500"
          data-lenis-prevent
        >
          <span aria-hidden className="mx-auto block h-1.5 w-12 rounded-full bg-sn-sand-dark" />
          <div className="mt-4 flex items-center justify-between">
            <Dialog.Title className="font-[family-name:var(--sn-font-display)] text-2xl font-black">Filtres</Dialog.Title>
            <Dialog.Close className="grid size-10 place-items-center rounded-full bg-sn-sand-dark" aria-label="Fermer les filtres">
              <X className="size-4" />
            </Dialog.Close>
          </div>
          <Chips title="Marque" options={filterOptions.brands} selected={f.brands} onToggle={(v) => onChange({ ...f, brands: toggleIn(f.brands, v) })} />
          <Chips title="Utilisation" options={filterOptions.uses} selected={f.uses} onToggle={(v) => onChange({ ...f, uses: toggleIn(f.uses, v) })} />
          <Chips title="Instruments" options={filterOptions.types} selected={f.types} onToggle={(v) => onChange({ ...f, types: toggleIn(f.types, v) })} />
          <Chips
            title="Disponibilité"
            options={[
              { value: "promo", label: "En promotion" },
              { value: "isNew", label: "Nouveautés" },
              { value: "inStock", label: "En stock" },
            ]}
            selected={(["promo", "isNew", "inStock"] as const).filter((k) => f[k])}
            onToggle={(k) => onChange({ ...f, [k]: !f[k] })}
          />
          <div className="sticky bottom-0 mt-8 grid grid-cols-2 gap-2 bg-sn-sand pt-2">
            <button
              type="button"
              onClick={() => onChange({ ...f, brands: [], uses: [], types: [], shades: [], promo: false, isNew: false, inStock: false })}
              className="h-12 rounded-full border border-sn-ink/20 font-semibold"
            >
              Tout effacer
            </button>
            <Dialog.Close className="h-12 rounded-full bg-sn-navy font-semibold text-white">
              Voir {resultCount} produit{resultCount > 1 ? "s" : ""}
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

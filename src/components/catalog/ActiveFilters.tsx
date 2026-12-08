import { X } from "lucide-react";

import { getManufacturer } from "@/data/manufacturers";
import { getUse } from "@/data/uses";
import { emptyFilters, type CatalogFilters } from "@/lib/catalog";

interface Chip {
  key: string;
  label: string;
  remove: (f: CatalogFilters) => CatalogFilters;
}

function chipsFor(f: CatalogFilters): Chip[] {
  return [
    ...f.brands.map((b) => ({
      key: `b-${b}`,
      label: getManufacturer(b)?.name ?? b,
      remove: (x: CatalogFilters) => ({ ...x, brands: x.brands.filter((v) => v !== b) }),
    })),
    ...f.uses.map((u) => ({
      key: `u-${u}`,
      label: getUse(u)?.short ?? u,
      remove: (x: CatalogFilters) => ({ ...x, uses: x.uses.filter((v) => v !== u) }),
    })),
    ...f.types.map((t) => ({
      key: `t-${t}`,
      label: t === "diamant" ? "Diamant" : "Carbure de tungstène",
      remove: (x: CatalogFilters) => ({ ...x, types: x.types.filter((v) => v !== t) }),
    })),
    ...f.shades.map((s) => ({
      key: `s-${s}`,
      label: `Teinte ${s}`,
      remove: (x: CatalogFilters) => ({ ...x, shades: x.shades.filter((v) => v !== s) }),
    })),
    ...(f.promo ? [{ key: "promo", label: "En promotion", remove: (x: CatalogFilters) => ({ ...x, promo: false }) }] : []),
    ...(f.isNew ? [{ key: "new", label: "Nouveautés", remove: (x: CatalogFilters) => ({ ...x, isNew: false }) }] : []),
    ...(f.inStock ? [{ key: "stock", label: "En stock", remove: (x: CatalogFilters) => ({ ...x, inStock: false }) }] : []),
  ];
}

export function ActiveFilters({
  filters,
  onChange,
  base = emptyFilters,
}: {
  filters: CatalogFilters;
  onChange: (f: CatalogFilters) => void;
  /** Locked filters of the page, kept when clearing. */
  base?: CatalogFilters;
}) {
  const chips = chipsFor(filters).filter((c) => !chipsFor(base).some((b) => b.key === c.key));
  if (chips.length === 0) return null;
  return (
    <ul className="flex flex-wrap items-center gap-2" aria-label="Filtres actifs">
      {chips.map((c) => (
        <li key={c.key}>
          <button
            type="button"
            onClick={() => onChange(c.remove(filters))}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary py-1 pl-3 pr-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
            aria-label={`Retirer le filtre ${c.label}`}
          >
            {c.label}
            <X className="size-3.5" strokeWidth={1.5} aria-hidden />
          </button>
        </li>
      ))}
      <li>
        <button type="button" onClick={() => onChange(base)} className="text-xs font-semibold text-brand-secondary link-underline">
          Tout effacer
        </button>
      </li>
    </ul>
  );
}

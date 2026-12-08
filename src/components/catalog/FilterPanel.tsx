import type { ReactNode } from "react";

import { manufacturers } from "@/data/manufacturers";
import type { BurType, ManufacturerSlug, Product, UseSlug } from "@/data/products";
import { clinicalUses } from "@/data/uses";
import { shadeOptions, type CatalogFilters } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export interface FilterLocks {
  brand?: boolean;
  use?: boolean;
  promo?: boolean;
}

interface FilterPanelProps {
  products: Product[];
  filters: CatalogFilters;
  onChange: (next: CatalogFilters) => void;
  locks?: FilterLocks;
}

const TYPE_LABEL: Record<BurType, string> = { diamant: "Diamant", carbure: "Carbure de tungstène" };

function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="border-b py-5 first:pt-0 last:border-0">
      <legend className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.14em] text-primary">{title}</legend>
      {children}
    </fieldset>
  );
}

function Check({
  label,
  count,
  checked,
  onChange,
}: {
  label: string;
  count: number;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-lg py-1.5 text-sm text-foreground hover:text-primary">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="size-4 shrink-0 cursor-pointer rounded border-input accent-[var(--brand-primary)]"
      />
      <span className="flex-1 leading-snug">{label}</span>
      <span className="text-xs tabular-nums text-muted-foreground">{count}</span>
    </label>
  );
}

export function FilterPanel({ products, filters, onChange, locks = {} }: FilterPanelProps) {
  const count = (pred: (p: Product) => boolean) => products.filter(pred).length;
  const brandOpts = manufacturers.filter((m) => count((p) => p.brand === m.slug) > 0);
  const useOpts = clinicalUses.filter((u) => count((p) => p.uses.includes(u.slug)) > 0);
  const typeOpts = (["diamant", "carbure"] as BurType[]).filter((t) => count((p) => p.type === t) > 0);
  const shades = shadeOptions(products);

  return (
    <div>
      {!locks.brand && brandOpts.length > 1 && (
        <Group title="Marque">
          {brandOpts.map((m) => (
            <Check
              key={m.slug}
              label={m.name}
              count={count((p) => p.brand === m.slug)}
              checked={filters.brands.includes(m.slug)}
              onChange={() => onChange({ ...filters, brands: toggle<ManufacturerSlug>(filters.brands, m.slug) })}
            />
          ))}
        </Group>
      )}
      {!locks.use && useOpts.length > 1 && (
        <Group title="Utilisation">
          {useOpts.map((u) => (
            <Check
              key={u.slug}
              label={u.name}
              count={count((p) => p.uses.includes(u.slug))}
              checked={filters.uses.includes(u.slug)}
              onChange={() => onChange({ ...filters, uses: toggle<UseSlug>(filters.uses, u.slug) })}
            />
          ))}
        </Group>
      )}
      {typeOpts.length > 0 && (
        <Group title="Type (Komet)">
          {typeOpts.map((t) => (
            <Check
              key={t}
              label={TYPE_LABEL[t]}
              count={count((p) => p.type === t)}
              checked={filters.types.includes(t)}
              onChange={() => onChange({ ...filters, types: toggle<BurType>(filters.types, t) })}
            />
          ))}
        </Group>
      )}
      {shades.length > 0 && (
        <Group title="Teinte">
          <div className="flex flex-wrap gap-1.5">
            {shades.map((s) => {
              const on = filters.shades.includes(s);
              return (
                <button
                  key={s}
                  type="button"
                  aria-pressed={on}
                  onClick={() => onChange({ ...filters, shades: toggle(filters.shades, s) })}
                  className={cn(
                    "rounded-full border px-2.5 py-1 text-xs font-medium transition-colors",
                    on ? "border-primary bg-primary text-white" : "bg-card text-foreground hover:border-brand-secondary/50",
                  )}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </Group>
      )}
      <Group title="Sélection">
        {!locks.promo && (
          <Check label="En promotion" count={count((p) => p.isPromo)} checked={filters.promo} onChange={() => onChange({ ...filters, promo: !filters.promo })} />
        )}
        <Check label="Nouveautés" count={count((p) => p.isNew)} checked={filters.isNew} onChange={() => onChange({ ...filters, isNew: !filters.isNew })} />
      </Group>
      <Group title="Disponibilité">
        <Check
          label="En stock uniquement"
          count={count((p) => p.inStock)}
          checked={filters.inStock}
          onChange={() => onChange({ ...filters, inStock: !filters.inStock })}
        />
      </Group>
    </div>
  );
}

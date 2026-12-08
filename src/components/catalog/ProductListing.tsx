import { SlidersHorizontal, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";

import { Container } from "@/components/common/Container";
import { SlideOver } from "@/components/common/SlideOver";
import { Button } from "@/components/ui/button";
import type { Product } from "@/data/products";
import { useBrand } from "@/lib/brand-context";
import {
  applyFilters,
  countActiveFilters,
  emptyFilters,
  normalize,
  sortOptions,
  sortProducts,
  type CatalogFilters,
  type SortKey,
} from "@/lib/catalog";
import { getManufacturer } from "@/data/manufacturers";

import { ActiveFilters } from "./ActiveFilters";
import { FilterPanel, type FilterLocks } from "./FilterPanel";
import { ProductCard } from "./ProductCard";

const PAGE = 12;

interface ProductListingProps {
  products: Product[];
  locks?: FilterLocks;
  query?: string | undefined;
  onClearQuery?: () => void;
}

function matchesQuery(p: Product, q: string): boolean {
  const words = normalize(q).split(/\s+/).filter(Boolean);
  const hay = normalize(`${p.name} ${p.reference} ${getManufacturer(p.brand)?.name ?? ""}`);
  return words.every((w) => hay.includes(w));
}

/** Filterable, sortable product grid with "Charger plus". */
export function ProductListing({ products, locks = {}, query, onClearQuery }: ProductListingProps) {
  const brand = useBrand();
  const [filters, setFilters] = useState<CatalogFilters>(emptyFilters);
  const [sort, setSort] = useState<SortKey>("featured");
  const [visible, setVisible] = useState(PAGE);
  const [drawer, setDrawer] = useState(false);

  const base = useMemo(() => (query ? products.filter((p) => matchesQuery(p, query)) : products), [products, query]);
  const results = useMemo(
    () => sortProducts(applyFilters(base, filters), sort, brand.id),
    [base, filters, sort, brand.id],
  );
  const active = countActiveFilters(filters);

  const change = (f: CatalogFilters) => {
    setFilters(f);
    setVisible(PAGE);
  };

  return (
    <Container className="py-10 lg:py-14">
      <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block" aria-label="Filtres">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2" data-lenis-prevent>
            <FilterPanel products={base} filters={filters} onChange={change} locks={locks} />
          </div>
        </aside>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
            <p className="text-sm text-muted-foreground" aria-live="polite">
              <span className="font-display font-bold text-primary">{results.length}</span> produit{results.length > 1 ? "s" : ""}
              {query && (
                <>
                  {" "}pour « <span className="font-medium text-primary">{query}</span> »
                  {onClearQuery && (
                    <button type="button" onClick={onClearQuery} className="ml-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-secondary" aria-label="Effacer la recherche">
                      <X className="size-3" /> effacer
                    </button>
                  )}
                </>
              )}
            </p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="lg:hidden" onClick={() => setDrawer(true)}>
                <SlidersHorizontal strokeWidth={1.5} /> Filtres{active > 0 && ` (${active})`}
              </Button>
              <label className="flex items-center gap-2 text-sm">
                <span className="hidden text-muted-foreground sm:inline">Trier par</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortKey)}
                  className="h-9 rounded-full border border-input bg-card px-3 text-sm font-medium text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {sortOptions.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <ActiveFilters filters={filters} onChange={change} />
          {active > 0 && <div className="h-4" />}

          {results.length === 0 ? (
            <div className="mt-6 rounded-3xl border border-dashed bg-card px-6 py-16 text-center">
              <p className="font-display text-lg font-semibold text-primary">Aucun produit ne correspond à ces critères</p>
              <p className="mt-2 text-sm text-muted-foreground">Retirez un filtre ou élargissez votre recherche.</p>
              <Button variant="outline" className="mt-6" onClick={() => change(emptyFilters)}>
                Réinitialiser les filtres
              </Button>
            </div>
          ) : (
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
              <AnimatePresence initial={false}>
                {results.slice(0, visible).map((p, i) => (
                  <motion.li
                    key={p.slug}
                    layout="position"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, delay: Math.min(i % PAGE, 8) * 0.04 }}
                  >
                    <ProductCard product={p} priority={i < 4} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}

          {visible < results.length && (
            <div className="mt-10 flex flex-col items-center gap-3">
              <p className="text-xs text-muted-foreground">
                {Math.min(visible, results.length)} sur {results.length} produits
              </p>
              <Button variant="outline" size="lg" onClick={() => setVisible((v) => v + PAGE)}>
                Charger plus
              </Button>
            </div>
          )}
        </div>
      </div>

      <SlideOver
        open={drawer}
        onOpenChange={setDrawer}
        side="left"
        title="Filtres"
        description="Affinez la liste des produits."
        footer={
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => change(emptyFilters)}>
              Effacer
            </Button>
            <Button className="flex-1" onClick={() => setDrawer(false)}>
              Voir {results.length} produit{results.length > 1 ? "s" : ""}
            </Button>
          </div>
        }
      >
        <div className="px-5 py-5">
          <FilterPanel products={base} filters={filters} onChange={change} locks={locks} />
        </div>
      </SlideOver>
    </Container>
  );
}

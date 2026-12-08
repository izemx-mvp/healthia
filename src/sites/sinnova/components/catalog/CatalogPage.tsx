import { useNavigate } from "@tanstack/react-router";
import { LayoutGrid, List, Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { applyFilters, countActiveFilters, getProducts, searchProducts, sortOptions, sortProducts, type CatalogFilters, type SortKey } from "@/lib/catalog";
import { cn } from "@/lib/utils";

import { filterOptions, filtersFromSearch, searchFromFilters, type CatalogPatch, type CatalogSearch } from "../../lib/catalog-search";
import { PageHero } from "../common/PageHero";
import { SnButton } from "../common/SnButton";
import { FilterPill, TogglePill } from "./FilterPill";
import { FilterSheet } from "./FilterSheet";
import { ProductCard } from "./ProductCard";

const PAGE = 12;

/** /ma/catalogue — sticky pill filters, sort, grid/list views, "Charger plus". */
export function CatalogPage({ search }: { search: CatalogSearch }) {
  const navigate = useNavigate();
  const filters = filtersFromSearch(search);
  const sort: SortKey = search.tri ?? "featured";
  const view = search.vue === "liste" ? "list" : "grid";
  const [limit, setLimit] = useState(PAGE);
  const [q, setQ] = useState(search.q ?? "");

  useEffect(() => setQ(search.q ?? ""), [search.q]);

  const results = useMemo(() => {
    const base = search.q ? searchProducts(search.q, "ma", 999) : getProducts("ma");
    return sortProducts(applyFilters(base, filters), sort, "ma");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search.q, search.marque, search.usage, search.type, search.promo, search.nouveau, search.stock, sort]);

  useEffect(() => setLimit(PAGE), [results]);

  const update = (patch: CatalogPatch) =>
    void navigate({ to: "/ma/catalogue", search: (prev: CatalogSearch) => ({ ...prev, ...patch }) as CatalogSearch, replace: true, resetScroll: false });
  const setFilters = (f: CatalogFilters) => update(searchFromFilters(f));
  const active = countActiveFilters(filters);
  const all = getProducts("ma");
  const count = (pred: (p: (typeof all)[number]) => boolean) => all.filter(pred).length;

  return (
    <>
      <PageHero
        eyebrow="Catalogue"
        crumbs={[{ label: "Catalogue" }]}
        lines={["Le catalogue", <span key="b" className="text-sn-blue">BISCO, Tokuyama, Komet.</span>]}
        intro="Adhésifs, ciments, composites, protection pulpaire et instruments rotatifs : les références disponibles au Maroc, avec leur prix en MAD."
      />

      <div className="sticky top-[5.25rem] z-30 md:top-24">
        <div className="mx-auto max-w-7xl px-3 md:px-6">
          <div className="flex items-center gap-2 rounded-full border border-sn-sand-dark bg-sn-sand/85 p-1.5 shadow-[0_10px_30px_-20px_rgb(18_24_58/0.4)] backdrop-blur-xl">
            <form
              role="search"
              className="flex h-11 min-w-0 flex-1 items-center gap-2 rounded-full bg-sn-sand-light px-4 md:max-w-xs"
              onSubmit={(e) => {
                e.preventDefault();
                update({ q: q.trim() || undefined });
              }}
            >
              <Search className="size-4 shrink-0 text-sn-ink/50" />
              <label htmlFor="sn-cat-q" className="sr-only">Rechercher dans le catalogue</label>
              <input id="sn-cat-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Nom ou référence" className="min-w-0 flex-1 bg-transparent text-sm outline-none" />
              {search.q && (
                <button type="button" aria-label="Effacer la recherche" onClick={() => update({ q: undefined })}>
                  <X className="size-4" />
                </button>
              )}
            </form>
            <div className="no-scrollbar hidden flex-1 items-center gap-2 overflow-x-auto md:flex">
              <FilterPill label="Marque" options={filterOptions.brands.map((o) => ({ ...o, count: count((p) => p.brand === o.value) }))} selected={filters.brands} onChange={(brands) => setFilters({ ...filters, brands })} />
              <FilterPill label="Utilisation" options={filterOptions.uses.map((o) => ({ ...o, count: count((p) => p.uses.includes(o.value)) }))} selected={filters.uses} onChange={(uses) => setFilters({ ...filters, uses })} />
              <FilterPill label="Instruments" options={filterOptions.types.map((o) => ({ ...o, count: count((p) => p.type === o.value) }))} selected={filters.types} onChange={(types) => setFilters({ ...filters, types })} />
              <TogglePill label="Promotions" on={filters.promo} onChange={(promo) => setFilters({ ...filters, promo })} />
              <TogglePill label="Nouveautés" on={filters.isNew} onChange={(isNew) => setFilters({ ...filters, isNew })} />
              <TogglePill label="En stock" on={filters.inStock} onChange={(inStock) => setFilters({ ...filters, inStock })} />
            </div>
            <FilterSheet filters={filters} onChange={setFilters} activeCount={active} resultCount={results.length} />
          </div>
        </div>
      </div>

      <section aria-label="Produits" className="mx-auto max-w-7xl px-6 pb-28 pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sn-ink/70" aria-live="polite">
            <span className="sn-num font-semibold text-sn-ink">{results.length}</span> produit{results.length > 1 ? "s" : ""}
            {search.q && <> pour « {search.q} »</>}
            {active > 0 && (
              <button type="button" onClick={() => setFilters({ ...filters, brands: [], uses: [], types: [], promo: false, isNew: false, inStock: false })} className="ml-3 text-sm font-semibold text-sn-navy underline underline-offset-4">
                Effacer les filtres
              </button>
            )}
          </p>
          <div className="flex items-center gap-2">
            <label htmlFor="sn-sort" className="sr-only">Trier par</label>
            <select
              id="sn-sort"
              value={sort}
              onChange={(e) => update({ tri: e.target.value === "featured" ? undefined : (e.target.value as SortKey) })}
              className="h-11 rounded-full border border-sn-sand-dark bg-sn-sand-light px-4 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-sn-cyan"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <div role="group" aria-label="Affichage" className="flex rounded-full border border-sn-sand-dark bg-sn-sand-light p-1">
              {([["grid", "Grille", LayoutGrid], ["list", "Liste", List]] as const).map(([v, label, Icon]) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={view === v}
                  onClick={() => update({ vue: v === "list" ? "liste" : undefined })}
                  className={cn("inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-semibold", view === v ? "bg-sn-navy text-white" : "text-sn-ink/70")}
                >
                  <Icon className="size-4" />
                  <span className="hidden sm:inline">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {results.length === 0 ? (
          <div className="sn-card mt-10 p-12 text-center">
            <p className="font-[family-name:var(--sn-font-display)] text-2xl font-black">Aucun produit ne correspond.</p>
            <p className="mt-2 text-sn-ink/70">Retirez un filtre ou essayez une autre référence.</p>
          </div>
        ) : (
          <ul className={cn("mt-8 grid gap-4", view === "grid" ? "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1")}>
            {results.slice(0, limit).map((p) => (
              <li key={p.slug} className="animate-in fade-in-0 slide-in-from-bottom-2 duration-500">
                <ProductCard product={p} layout={view} />
              </li>
            ))}
          </ul>
        )}

        {results.length > limit && (
          <div className="mt-12 flex flex-col items-center gap-3">
            <p className="sn-num text-sm text-sn-ink/60">
              {limit} sur {results.length} produits
            </p>
            <SnButton variant="outline" onClick={() => setLimit((l) => l + PAGE)}>
              Charger plus
            </SnButton>
          </div>
        )}
      </section>
    </>
  );
}

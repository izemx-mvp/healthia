import * as Dialog from "@radix-ui/react-dialog";
import { useNavigate } from "@tanstack/react-router";
import { Clock, CornerDownLeft, Search, X } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";

import { manufacturers } from "@/data/manufacturers";
import { normalize, searchProducts } from "@/lib/catalog";
import { cn } from "@/lib/utils";

import { popularSearches } from "../../data/navigation";
import { solutions } from "../../data/solutions";
import { useSnUi } from "../../lib/ui-store";
import { ProductVisual } from "../common/ProductVisual";
import { Price } from "../common/Price";
import { SolutionGlyph } from "../solutions/SolutionGlyph";

const RECENT_KEY = "ma:recent-searches";

interface Hit {
  group: "Produits" | "Solutions" | "Marques";
  key: string;
  href: string;
  label: string;
  meta: string;
  node: ReactNode;
  thumb: ReactNode;
}

function readRecent(): string[] {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]");
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string").slice(0, 5) : [];
  } catch {
    return [];
  }
}

/** Full-screen search: products, solutions and brands, keyboard navigation, recent searches. */
export function SearchOverlay() {
  const open = useSnUi((s) => s.searchOpen);
  const set = useSnUi((s) => s.set);
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    if (open) setRecent(readRecent());
    else setQuery("");
  }, [open]);

  const hits = useMemo<Hit[]>(() => {
    const q = normalize(query.trim());
    if (q.length < 2) return [];
    const products: Hit[] = searchProducts(query, "ma", 6).map((p) => ({
      group: "Produits",
      key: p.slug,
      href: `/ma/produit/${p.slug}`,
      label: p.name,
      meta: p.reference,
      node: <Price product={p} className="text-sm" />,
      thumb: <ProductVisual product={p} className="size-12 shrink-0 rounded-2xl" />,
    }));
    const sols: Hit[] = solutions
      .filter((s) => normalize(`${s.name} ${s.short} ${s.tagline}`).includes(q))
      .map((s) => ({ group: "Solutions", key: s.slug, href: `/ma/solutions/${s.slug}`, label: s.name, meta: "Protocole", node: null,
        thumb: (
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sn-navy text-white">
            <SolutionGlyph motif={s.motif} className="size-7" />
          </span>
        ),
      }));
    const brands: Hit[] = manufacturers
      .filter((m) => normalize(`${m.name} ${m.specialty}`).includes(q))
      .map((m) => ({ group: "Marques", key: m.slug, href: `/ma/marques/${m.slug}`, label: m.name, meta: m.specialty, node: null,
        thumb: <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sn-sand-dark font-black text-sn-navy">{m.shortName.slice(0, 1)}</span>,
      }));
    return [...products, ...sols, ...brands];
  }, [query]);

  useEffect(() => setActive(0), [query]);

  const go = (href: string, term = query.trim()) => {
    if (term.length >= 2) {
      const next = [term, ...readRecent().filter((r) => r.toLowerCase() !== term.toLowerCase())].slice(0, 5);
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    }
    set({ searchOpen: false });
    void navigate({ to: href as "/ma" });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" && hits.length) {
      e.preventDefault();
      setActive((i) => (i + 1) % hits.length);
    } else if (e.key === "ArrowUp" && hits.length) {
      e.preventDefault();
      setActive((i) => (i - 1 + hits.length) % hits.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const hit = hits[active];
      if (hit) go(hit.href);
      else if (query.trim()) go(`/ma/catalogue?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const groups = (["Produits", "Solutions", "Marques"] as const).map((g) => ({ g, items: hits.filter((h) => h.group === g) }));

  return (
    <Dialog.Root open={open} onOpenChange={(v) => set({ searchOpen: v })}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-sn-navy-deep/40 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-x-0 top-0 z-[91] max-h-[100dvh] overflow-y-auto bg-sn-sand pb-10 shadow-2xl data-[state=open]:animate-in data-[state=open]:slide-in-from-top-6 data-[state=open]:fade-in-0 md:inset-x-6 md:top-4 md:max-h-[calc(100dvh-2rem)] md:rounded-[32px]"
        >
          <Dialog.Title className="sr-only">Rechercher</Dialog.Title>
          <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-sn-sand-dark bg-sn-sand px-5 py-4 md:px-8 md:py-6">
            <Search className="size-6 shrink-0 text-sn-navy" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Produit, référence, protocole, marque…"
              aria-label="Rechercher"
              role="combobox"
              aria-expanded={hits.length > 0}
              aria-controls="sn-search-results"
              aria-activedescendant={hits[active] ? `sn-hit-${active}` : undefined}
              className="min-w-0 flex-1 bg-transparent font-[family-name:var(--sn-font-display)] text-2xl font-extrabold text-sn-ink outline-none placeholder:text-sn-ink/35 md:text-4xl"
            />
            <Dialog.Close className="grid size-11 shrink-0 place-items-center rounded-full bg-sn-navy text-white" aria-label="Fermer la recherche">
              <X className="size-5" />
            </Dialog.Close>
          </div>

          <div className="px-5 pt-6 md:px-8">
            {query.trim().length < 2 ? (
              <div className="grid gap-8 md:grid-cols-2">
                {recent.length > 0 && (
                  <div>
                    <p className="sn-eyebrow text-sn-navy">Recherches récentes</p>
                    <ul className="mt-4 space-y-1">
                      {recent.map((r) => (
                        <li key={r}>
                          <button type="button" onClick={() => setQuery(r)} className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left hover:bg-sn-sand-light">
                            <Clock className="size-4 text-sn-ink/50" /> {r}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div>
                  <p className="sn-eyebrow text-sn-navy">Recherches populaires</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {popularSearches.map((p) => (
                      <button key={p} type="button" onClick={() => setQuery(p)} className="h-10 rounded-full border border-sn-sand-dark bg-sn-sand-light px-4 text-sm font-medium hover:border-sn-navy/40">
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : hits.length === 0 ? (
              <p className="py-10 text-center text-sn-ink/70">
                Aucun résultat pour « {query} ». Essayez une référence (ex. BIS-B-46000P) ou un nom de produit.
              </p>
            ) : (
              <div id="sn-search-results" role="listbox" aria-label="Résultats" className="grid gap-8 lg:grid-cols-3">
                {groups.map(({ g, items }) =>
                  items.length === 0 ? null : (
                    <div key={g} className={cn(g === "Produits" && "lg:col-span-2")}>
                      <p className="sn-eyebrow text-sn-navy">{g}</p>
                      <ul className="mt-3 space-y-1">
                        {items.map((h) => {
                          const index = hits.indexOf(h);
                          return (
                            <li key={h.key} id={`sn-hit-${index}`} role="option" aria-selected={index === active}>
                              <button
                                type="button"
                                onMouseEnter={() => setActive(index)}
                                onClick={() => go(h.href)}
                                className={cn(
                                  "flex w-full items-center gap-4 rounded-[20px] p-2.5 text-left transition-colors",
                                  index === active ? "bg-sn-sand-light ring-1 ring-sn-navy/15" : "hover:bg-sn-sand-light",
                                )}
                              >
                                {h.thumb}
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate font-semibold text-sn-ink">{h.label}</span>
                                  <span className="block truncate text-sm text-sn-ink/60">{h.meta}</span>
                                </span>
                                {h.node}
                                {index === active && <CornerDownLeft aria-hidden className="hidden size-4 text-sn-ink/50 md:block" />}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ),
                )}
              </div>
            )}
            <p className="mt-8 hidden text-xs text-sn-ink/55 md:block">↑ ↓ pour naviguer · Entrée pour ouvrir · Échap pour fermer</p>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}


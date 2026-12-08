import { Command as CommandPrimitive } from "cmdk";
import { ArrowRight, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { BrandImage } from "@/components/common/BrandImage";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { manufacturers, getManufacturer } from "@/data/manufacturers";
import { useBrand } from "@/lib/brand-context";
import { getProductsBySlugs, searchProducts } from "@/lib/catalog";
import { useCountryNavigate } from "@/lib/links";
import { useUi } from "@/lib/stores/ui";

const SUGGESTED = ["theracal-lc", "all-bond-universal", "palfique-lx5", "komet-856"];

const itemClass =
  "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm outline-none data-[selected=true]:bg-brand-tint";

/** Command-palette search over the catalogue (name, reference, brand). Ctrl/⌘ K or "/". */
export function SearchPalette() {
  const brand = useBrand();
  const open = useUi((s) => s.searchOpen);
  const setOpen = useUi((s) => s.setSearchOpen);
  const navigate = useCountryNavigate();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const results = useMemo(() => searchProducts(query, brand.id, 8), [query, brand.id]);
  const suggestions = useMemo(() => getProductsBySlugs(SUGGESTED, brand.id), [brand.id]);
  const list = query.trim() ? results : suggestions;

  const go = (fn: () => Promise<void>) => {
    setOpen(false);
    void fn();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="top-[12vh] max-w-xl translate-y-0 gap-0 overflow-hidden rounded-3xl p-0 sm:rounded-3xl">
        <DialogTitle className="sr-only">Rechercher un produit</DialogTitle>
        <DialogDescription className="sr-only">
          Recherchez par nom, référence ou marque. Utilisez les flèches pour naviguer et Entrée pour ouvrir.
        </DialogDescription>
        <CommandPrimitive shouldFilter={false} loop className="flex flex-col">
          <div className="flex items-center gap-3 border-b px-5">
            <Search className="size-5 text-brand-secondary" strokeWidth={1.5} aria-hidden />
            <CommandPrimitive.Input
              value={query}
              onValueChange={setQuery}
              placeholder="TheraCal, 801.314, Tokuyama…"
              className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
            />
          </div>
          <CommandPrimitive.List data-lenis-prevent className="max-h-[60vh] overflow-y-auto p-2">
            <CommandPrimitive.Empty className="px-3 py-10 text-center text-sm text-muted-foreground">
              Aucun produit ne correspond à « {query} ».
            </CommandPrimitive.Empty>
            {list.length > 0 && (
              <CommandPrimitive.Group
                heading={query.trim() ? `${results.length} résultat${results.length > 1 ? "s" : ""}` : "Produits populaires"}
                className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-muted-foreground"
              >
                {list.map((p) => (
                  <CommandPrimitive.Item
                    key={p.slug}
                    value={p.slug}
                    onSelect={() => go(() => navigate(`/produit/${p.slug}`))}
                    className={itemClass}
                  >
                    <BrandImage product={p} alt="" className="size-11 shrink-0 rounded-lg bg-studio" fit="contain" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold text-primary">{p.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {getManufacturer(p.brand)?.name} · Réf. {p.reference}
                      </span>
                    </span>
                    <ArrowRight className="size-4 text-brand-secondary" strokeWidth={1.5} aria-hidden />
                  </CommandPrimitive.Item>
                ))}
              </CommandPrimitive.Group>
            )}
            {!query.trim() && (
              <CommandPrimitive.Group
                heading="Marques"
                className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-muted-foreground"
              >
                {manufacturers.map((m) => (
                  <CommandPrimitive.Item
                    key={m.slug}
                    value={`marque-${m.slug}`}
                    onSelect={() => go(() => navigate(`/marques/${m.slug}`))}
                    className={itemClass}
                  >
                    <span className="font-display font-bold text-primary">{m.name}</span>
                    <span className="text-xs text-muted-foreground">{m.specialty}</span>
                  </CommandPrimitive.Item>
                ))}
              </CommandPrimitive.Group>
            )}
            {query.trim() && results.length > 0 && (
              <CommandPrimitive.Item
                value="voir-tout"
                onSelect={() => go(() => navigate("/boutique", { q: query.trim() }))}
                className={`${itemClass} justify-center font-semibold text-brand-secondary`}
              >
                Voir tous les résultats dans la boutique
              </CommandPrimitive.Item>
            )}
          </CommandPrimitive.List>
        </CommandPrimitive>
      </DialogContent>
    </Dialog>
  );
}

import { ArrowRight, Search } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { manufacturers } from "@/data/manufacturers";
import { CountryLink, useCountryNavigate } from "@/lib/links";

import { BrandLogo } from "./BrandLogo";
import { Container } from "./Container";
import { RibbonArt } from "./RibbonArt";
import { Ruler } from "./Ruler";

/** French 404 with search and links to the brands. */
export function NotFoundView({ standalone = false }: { standalone?: boolean }) {
  const navigate = useCountryNavigate();
  const [q, setQ] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void navigate("/boutique", q.trim() ? { q: q.trim() } : undefined);
  };

  return (
    <section className="relative overflow-hidden bg-enamel">
      <div className="absolute inset-0 bg-brand-grid opacity-60" />
      <RibbonArt className="absolute -bottom-20 -left-20 h-72 w-[720px] opacity-20" highlight={false} />
      <Container className="relative py-16 sm:py-24">
        {standalone && (
          <CountryLink to="" aria-label="Retour à l'accueil" className="mb-12 inline-block">
            <BrandLogo className="h-10" />
          </CountryLink>
        )}
        <p className="font-display text-7xl font-extrabold text-brand-gradient sm:text-8xl">404</p>
        <Ruler className="mt-4 max-w-xs" label="0 — 404 mm" />
        <h1 className="mt-8 text-3xl font-bold text-primary sm:text-4xl">Page introuvable</h1>
        <p className="mt-3 max-w-xl text-muted-foreground">
          La page demandée n'existe pas ou a été déplacée. Recherchez un produit ou parcourez nos marques.
        </p>

        <form onSubmit={onSubmit} role="search" className="mt-8 flex max-w-xl gap-2">
          <label htmlFor="nf-search" className="sr-only">
            Rechercher un produit
          </label>
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" strokeWidth={1.5} />
            <input
              id="nf-search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Nom, référence ou marque…"
              className="h-12 w-full rounded-full border border-input bg-card pl-11 pr-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <Button type="submit" size="lg">
            Rechercher
          </Button>
        </form>

        <div className="mt-10 grid max-w-3xl gap-3 sm:grid-cols-3">
          {manufacturers.map((m) => (
            <CountryLink
              key={m.slug}
              to={`/marques/${m.slug}`}
              className="group flex items-center justify-between glass-card rounded-2xl px-5 py-4 transition-shadow hover:shadow-brand"
            >
              <span>
                <span className="block font-display font-bold text-primary">{m.name}</span>
                <span className="text-xs text-muted-foreground">{m.country}</span>
              </span>
              <ArrowRight className="size-4 text-brand-secondary transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
            </CountryLink>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="outline">
            <CountryLink to="">Retour à l'accueil</CountryLink>
          </Button>
          <Button asChild variant="ghost">
            <CountryLink to="/boutique">Voir la boutique</CountryLink>
          </Button>
        </div>
      </Container>
    </section>
  );
}

import { FileText, LogOut } from "lucide-react";
import type { ReactNode } from "react";

import { ProductCard } from "@/components/catalog/ProductCard";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/ui/button";
import { useBrand } from "@/lib/brand-context";
import { getProductsBySlugs } from "@/lib/catalog";
import { formatDate } from "@/lib/format";
import { CountryLink, useCountryNavigate } from "@/lib/links";
import type { ProUser } from "@/lib/auth-service";
import { useAuth } from "@/lib/stores/auth";
import { useDownloads } from "@/lib/stores/downloads";
import { useWishlist } from "@/lib/stores/wishlist";

import { RecentOrders } from "./RecentOrders";

function Block({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-primary">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function Dashboard({ user }: { user: ProUser }) {
  const brand = useBrand();
  const { logout } = useAuth();
  const navigate = useCountryNavigate();
  const favorites = getProductsBySlugs(useWishlist((s) => s.slugs), brand.id);
  const downloads = useDownloads((s) => s.entries);

  return (
    <Container className="space-y-12 py-10 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-6 rounded-[2rem] bg-primary p-8 text-white sm:p-10">
        <div>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">Espace pro</p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">Bonjour, {user.nom}</h1>
          <p className="mt-2 text-sm text-white/80">
            {user.cabinet} · {user.specialite} · {user.wilaya}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="white">
            <CountryLink to="/boutique">Commander</CountryLink>
          </Button>
          <Button
            variant="ghost"
            className="text-white hover:bg-white/10 hover:text-white"
            onClick={async () => {
              await logout();
              void navigate("");
            }}
          >
            <LogOut strokeWidth={1.5} /> Se déconnecter
          </Button>
        </div>
      </div>

      <Block title="Commandes récentes">
        <RecentOrders />
      </Block>

      <Block
        title="Mes favoris"
        action={
          <CountryLink to="/favoris" className="text-sm font-semibold text-brand-secondary link-underline">
            Tout voir
          </CountryLink>
        }
      >
        {favorites.length === 0 ? (
          <p className="rounded-2xl border border-dashed p-6 text-sm text-muted-foreground">
            Ajoutez des produits à vos favoris avec le cœur présent sur chaque fiche.
          </p>
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {favorites.slice(0, 4).map((p) => (
              <li key={p.slug}><ProductCard product={p} /></li>
            ))}
          </ul>
        )}
      </Block>

      <Block title="Fiches techniques téléchargées">
        {downloads.length === 0 ? (
          <p className="rounded-2xl border border-dashed p-6 text-sm text-muted-foreground">
            Les fiches téléchargées depuis l'onglet « Documents » des produits apparaîtront ici.
          </p>
        ) : (
          <ul className="divide-y glass-card rounded-2xl">
            {downloads.map((d) => {
              const p = getProductsBySlugs([d.slug], brand.id)[0];
              return (
                <li key={`${d.slug}-${d.label}`} className="flex items-center gap-4 p-4">
                  <FileText className="size-5 text-brand-secondary" strokeWidth={1.5} aria-hidden />
                  <span className="flex-1 text-sm">
                    <CountryLink to={`/produit/${d.slug}`} className="font-semibold text-primary link-underline">
                      {p?.name ?? d.slug}
                    </CountryLink>
                    <span className="block text-xs text-muted-foreground">{d.label} · {formatDate(d.at, brand.locale)}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </Block>
    </Container>
  );
}

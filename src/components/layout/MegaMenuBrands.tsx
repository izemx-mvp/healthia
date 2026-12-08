import { ArrowRight } from "lucide-react";

import { BrandImage } from "@/components/common/BrandImage";
import { manufacturers } from "@/data/manufacturers";
import { useBrand } from "@/lib/brand-context";
import { countByBrand } from "@/lib/catalog";
import { CountryLink } from "@/lib/links";

export function MegaMenuBrands({ onNavigate }: { onNavigate: () => void }) {
  const brand = useBrand();
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1fr_1fr_0.8fr]">
      {manufacturers.map((m) => (
        <CountryLink
          key={m.slug}
          to={`/marques/${m.slug}`}
          onClick={onNavigate}
          className="group flex flex-col overflow-hidden glass-card rounded-2xl transition-shadow hover:shadow-brand"
        >
          <BrandImage
            slot={`brands/${m.slug}`}
            alt=""
            className="h-28 bg-studio"
            sizes="240px"
          />
          <div className="flex flex-1 flex-col p-4">
            <span className="font-display text-lg font-extrabold tracking-tight text-primary">
              {m.name}
            </span>
            <span className="mt-1 text-xs text-muted-foreground">{m.specialty}</span>
            <span className="mt-3 flex items-center justify-between text-xs font-semibold text-brand-secondary">
              {countByBrand(brand.id, m.slug)} références
              <ArrowRight
                className="size-3.5 transition-transform group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </span>
          </div>
        </CountryLink>
      ))}
      <div className="flex flex-col justify-between rounded-2xl bg-brand-tint p-5">
        <p className="text-sm text-primary">
          Importateur officiel : produits authentiques, traçables et stockés à{" "}
          {brand.contact.city.split(",").pop()?.trim()}.
        </p>
        <CountryLink
          to="/marques"
          onClick={onNavigate}
          className="mt-4 inline-flex items-center gap-2 font-display text-sm font-semibold text-primary link-underline"
        >
          Toutes nos marques <ArrowRight className="size-4" strokeWidth={1.5} />
        </CountryLink>
      </div>
    </div>
  );
}

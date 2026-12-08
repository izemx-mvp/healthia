import { ArrowRight } from "lucide-react";

import { BrandImage } from "@/components/common/BrandImage";
import { clinicalUses } from "@/data/uses";
import { useBrand } from "@/lib/brand-context";
import { countByUse } from "@/lib/catalog";
import { CountryLink } from "@/lib/links";

/** Uses mega menu: numbered rows with photo thumbnails and mono counts. */
export function MegaMenuUses({ onNavigate }: { onNavigate: () => void }) {
  const brand = useBrand();
  return (
    <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
      {clinicalUses.map((u, i) => (
        <li key={u.slug}>
          <CountryLink
            to={`/utilisations/${u.slug}`}
            onClick={onNavigate}
            className="group flex items-center gap-3 rounded-2xl border border-transparent p-2 transition-colors hover:border-brand-secondary/15 hover:bg-brand-tint/70"
          >
            <span className="scan-hover relative size-16 shrink-0 overflow-hidden rounded-xl bg-studio">
              <BrandImage slot={`uses/${u.slug}`} alt="" className="h-full w-full" sizes="64px" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="font-mono text-[10px] text-brand-secondary">{String(i + 1).padStart(2, "0")}</span>
              <span className="block text-sm font-bold leading-snug text-primary">{u.name}</span>
              <span className="font-mono text-[11px] text-muted-foreground">{countByUse(brand.id, u.slug)} réf.</span>
            </span>
            <ArrowRight
              className="size-4 shrink-0 -translate-x-1 text-brand-accent opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
              strokeWidth={1.5}
              aria-hidden
            />
          </CountryLink>
        </li>
      ))}
    </ul>
  );
}

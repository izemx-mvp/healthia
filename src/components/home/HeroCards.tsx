import type { CSSProperties } from "react";

import { BrandImage } from "@/components/common/BrandImage";
import { getManufacturer } from "@/data/manufacturers";
import { useBrand } from "@/lib/brand-context";
import { getProductsBySlugs } from "@/lib/catalog";
import { CountryLink } from "@/lib/links";
import { cn } from "@/lib/utils";

const PICKS = ["theracal-lc", "palfique-lx5", "all-bond-universal", "komet-856"];

/** Layout of each floating card: position, rotation and float phase. */
const SLOTS = [
  { cls: "left-[0%] top-[8%] w-[44%]", r: "-5deg", delay: "0s" },
  { cls: "right-[-2%] top-[2%] w-[40%]", r: "4deg", delay: "-1.5s" },
  { cls: "left-[6%] bottom-[6%] w-[42%]", r: "3deg", delay: "-3s" },
  { cls: "right-[2%] bottom-[12%] w-[38%]", r: "-3deg", delay: "-4.5s" },
];

/** Floating glass "spec cards" layered over the hero visual (crisp HTML, accessible). */
export function HeroCards() {
  const brand = useBrand();
  const products = getProductsBySlugs(PICKS, brand.id);
  return (
    <ul className="absolute inset-0" aria-label="Produits phares">
      {products.map((p, i) => {
        const slot = SLOTS[i % SLOTS.length]!;
        return (
          <li
            key={p.slug}
            className={cn("absolute animate-float-soft", slot.cls)}
            style={{ "--r": slot.r, animationDelay: slot.delay } as CSSProperties}
          >
            <CountryLink
              to={`/produit/${p.slug}`}
              className="glass-card group block rounded-2xl p-2 transition-transform duration-500 hover:-translate-y-1"
            >
              <span className="scan-hover relative block overflow-hidden rounded-xl">
                <BrandImage
                  product={p}
                  alt=""
                  fit="contain"
                  className="aspect-[4/3] bg-studio"
                  imgClassName="p-2"
                  priority={i < 2}
                />
              </span>
              <span className="mt-2 flex items-center justify-between gap-2 px-1">
                <span className="text-readout text-brand-secondary">{getManufacturer(p.brand)?.name}</span>
                <span className="size-1.5 rounded-full bg-brand-accent pulse-dot" aria-hidden />
              </span>
              <span className="block truncate px-1 font-display text-sm font-bold text-primary">{p.name}</span>
              <span className="mt-1 flex items-center justify-between gap-2 border-t border-brand-secondary/10 px-1 pb-0.5 pt-1.5 font-mono text-[10px] text-muted-foreground">
                <span className="truncate">RÉF. {p.reference}</span>
                <span className="shrink-0">{p.packaging}</span>
              </span>
            </CountryLink>
          </li>
        );
      })}
    </ul>
  );
}

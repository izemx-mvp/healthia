import { manufacturers } from "@/data/manufacturers";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

import { Price } from "../common/Price";
import { ProductVisual } from "../common/ProductVisual";
import { SnLink } from "../common/SnLink";
import { AddControl } from "./AddControl";
import { ProductBadges } from "./ProductBadges";

/** Catalogue card: visual, brand, name, reference, price and the morphing "+" button. */
export function ProductCard({
  product,
  className,
  layout = "grid",
  large = false,
}: {
  product: Product;
  className?: string;
  layout?: "grid" | "list";
  large?: boolean;
}) {
  const brand = manufacturers.find((m) => m.slug === product.brand)?.name ?? product.brand;
  const href = `/ma/produit/${product.slug}`;

  if (layout === "list") {
    return (
      <article className={cn("sn-card group relative flex items-center gap-4 p-3 pr-4", className)} data-cursor="view">
        <ProductVisual product={product} className="size-20 shrink-0 rounded-[18px] md:size-24" />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sn-blue">{brand}</p>
          <h3 className="mt-1 truncate text-base font-semibold text-sn-ink">
            <SnLink to={href} className="after:absolute after:inset-0 after:rounded-[30px] focus-visible:outline-none">
              {product.name}
            </SnLink>
          </h3>
          <p className="mt-0.5 truncate text-sm text-sn-ink/60">
            Réf. {product.reference} · {product.packaging}
          </p>
        </div>
        <Price product={product} className="hidden flex-col items-end sm:flex" />
        <AddControl product={product} className="relative z-10" />
      </article>
    );
  }

  return (
    <article className={cn("sn-card group relative flex h-full flex-col p-3", className)} data-cursor="view">
      <div className="relative overflow-hidden rounded-[24px]">
        <ProductVisual
          product={product}
          className={cn("w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]", large ? "aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-80" : "aspect-[4/3]")}
        />
        <ProductBadges product={product} className="absolute left-3 top-3" />
      </div>
      <div className="flex flex-1 flex-col px-2 pb-1 pt-4">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sn-blue">{brand}</p>
        <h3 className={cn("mt-1.5 font-semibold leading-snug text-sn-ink", large ? "font-[family-name:var(--sn-font-display)] text-3xl font-black tracking-tight" : "text-lg")}>
          <SnLink to={href} className="after:absolute after:inset-0 after:rounded-[30px] focus-visible:outline-none">
            {product.name}
          </SnLink>
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-sn-ink/65">{product.shortDescription}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div>
            <p className="text-xs text-sn-ink/55">Réf. {product.reference}</p>
            <Price product={product} />
          </div>
          <AddControl product={product} className="relative z-10" />
        </div>
      </div>
    </article>
  );
}

import { motion, useReducedMotion } from "motion/react";
import { useRef } from "react";

import { BrandImage } from "@/components/common/BrandImage";
import { PriceTag } from "@/components/common/PriceTag";
import { getManufacturer } from "@/data/manufacturers";
import type { Product } from "@/data/products";
import { getUse } from "@/data/uses";
import { CountryLink } from "@/lib/links";
import { cn } from "@/lib/utils";

import { AddToCartButton } from "./AddToCartButton";
import { ProductBadges } from "./ProductBadges";
import { WishlistButton } from "./WishlistButton";

interface ProductCardProps {
  product: Product;
  className?: string;
  priority?: boolean;
}

/** Glass catalogue card: studio image with a light scan on hover, mono reference readout. */
export function ProductCard({ product, className, priority = false }: ProductCardProps) {
  const reduce = useReducedMotion();
  const imageRef = useRef<HTMLDivElement>(null);
  const brand = getManufacturer(product.brand);
  const use = product.uses[0] ? getUse(product.uses[0]) : undefined;

  return (
    <motion.article
      whileHover={reduce ? {} : { y: -6 }}
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-white/80 bg-card p-1.5 text-left shadow-[0_1px_2px] shadow-brand-primary/5 ring-1 ring-brand-secondary/10 transition-shadow duration-500 hover:shadow-brand-lg hover:ring-brand-accent/40",
        className,
      )}
    >
      <div className="scan-hover relative aspect-square overflow-hidden rounded-[1.05rem] bg-studio">
        <div
          ref={imageRef}
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transform-none"
        >
          <BrandImage product={product} alt="" fit="contain" className="h-full w-full" imgClassName="p-6" priority={priority} />
        </div>
        <ProductBadges product={product} className="absolute left-3 top-3" />
        <WishlistButton product={product} className="absolute right-3 top-3 z-10" />
        <span className="absolute bottom-3 left-3 rounded-full bg-white/80 px-2 py-0.5 font-mono text-[10px] text-primary backdrop-blur">
          {product.packaging}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
        <p className="flex items-center justify-between gap-2 text-readout text-brand-secondary">
          <span className="truncate">{brand?.name}</span>
          {use && <span className="shrink-0 text-muted-foreground">{use.short}</span>}
        </p>
        <h3 className="mt-1.5 line-clamp-2 font-display text-base font-bold leading-snug tracking-tight text-primary">
          <CountryLink to={`/produit/${product.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {product.name}
          </CountryLink>
        </h3>
        <p className="mt-1 font-mono text-[11px] text-muted-foreground">RÉF. {product.reference}</p>
        <div className="mt-auto pt-4">
          <div className="flex flex-col gap-3 border-t border-brand-secondary/10 pt-3.5">
            <PriceTag product={product} className="relative z-10" />
            <AddToCartButton product={product} flySource={imageRef} size="sm" compact className="relative z-10 w-full" />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

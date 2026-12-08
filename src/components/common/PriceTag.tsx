import { Lock } from "lucide-react";

import type { Product } from "@/data/products";
import { useBrand } from "@/lib/brand-context";
import { getPrice } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { CountryLink } from "@/lib/links";
import { useAuth } from "@/lib/stores/auth";
import { cn } from "@/lib/utils";

interface PriceTagProps {
  product: Product;
  size?: "sm" | "lg";
  className?: string;
  tone?: "light" | "dark";
}

/** Professional price, visible to logged-in pros only. */
export function PriceTag({ product, size = "sm", className, tone = "light" }: PriceTagProps) {
  const brand = useBrand();
  const { isPro } = useAuth();
  const price = getPrice(product, brand.id);
  const dark = tone === "dark";

  if (!price) return null;

  if (!isPro) {
    return (
      <CountryLink
        to="/compte/connexion"
        className={cn(
          "inline-flex items-center gap-1.5 text-xs font-medium link-underline",
          dark ? "text-white/80" : "text-brand-secondary",
          size === "lg" && "text-sm",
          className,
        )}
      >
        <Lock className="size-3.5" strokeWidth={1.5} aria-hidden />
        Prix pro — connectez-vous
      </CountryLink>
    );
  }

  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-2", className)}>
      <span
        className={cn(
          "font-display font-bold tabular-nums",
          dark ? "text-white" : "text-primary",
          size === "lg" ? "text-3xl" : "text-base",
        )}
      >
        {formatPrice(price.final, brand)}
      </span>
      {price.percent > 0 && (
        <span className={cn("tabular-nums line-through", dark ? "text-white/55" : "text-muted-foreground", size === "lg" ? "text-base" : "text-xs")}>
          {formatPrice(price.regular, brand)}
        </span>
      )}
      {size === "lg" && <span className="w-full text-xs text-muted-foreground">Prix professionnel</span>}
    </div>
  );
}

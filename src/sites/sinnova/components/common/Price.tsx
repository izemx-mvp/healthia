import { sinnova } from "@/config/brands/sinnova";
import type { Product } from "@/data/products";
import { getPrice } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

/** MAD amount with tabular numbers. */
export const mad = (value: number) => formatPrice(value, sinnova);

/** Product price for Morocco: final price, struck-through regular price during the offer. */
export function Price({ product, className, size = "md" }: { product: Product; className?: string; size?: "md" | "lg" }) {
  const p = getPrice(product, "ma");
  if (!p) return null;
  return (
    <span className={cn("sn-num inline-flex flex-wrap items-baseline gap-x-2", className)}>
      <span className={cn("font-semibold text-sn-ink", size === "lg" ? "text-3xl" : "text-base")}>{mad(p.final)}</span>
      {p.percent > 0 && (
        <span className={cn("text-sn-ink/55 line-through", size === "lg" ? "text-base" : "text-sm")}>
          <span className="sr-only">au lieu de </span>
          {mad(p.regular)}
        </span>
      )}
    </span>
  );
}

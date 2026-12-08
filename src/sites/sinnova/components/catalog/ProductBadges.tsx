import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

/** Small pills: offer, new, mini format, out of stock. */
export function ProductBadges({ product, className }: { product: Product; className?: string }) {
  const badges: { label: string; cls: string }[] = [];
  if (product.isPromo && product.promoPercent) badges.push({ label: `-${product.promoPercent}%`, cls: "bg-sn-cyan text-sn-navy-deep" });
  if (product.isNew) badges.push({ label: "Nouveau", cls: "bg-sn-navy text-white" });
  if (product.isMini) badges.push({ label: "Format mini", cls: "bg-white text-sn-navy" });
  if (!product.inStock) badges.push({ label: "Rupture", cls: "bg-sn-sand-dark text-sn-ink" });
  if (badges.length === 0) return null;
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
      {badges.map((b) => (
        <li key={b.label} className={cn("rounded-full px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-wider", b.cls)}>
          {b.label}
        </li>
      ))}
    </ul>
  );
}

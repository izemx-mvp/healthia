import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

const base = "inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em]";

export function ProductBadges({ product, className }: { product: Product; className?: string | undefined }) {
  const badges: { label: string; cls: string }[] = [];
  if (!product.inStock) badges.push({ label: "Épuisé", cls: "bg-brand-ink text-white" });
  if (product.isPromo && product.promoPercent) badges.push({ label: `-${product.promoPercent} %`, cls: "bg-primary text-white" });
  if (product.isNew) badges.push({ label: "Nouveau", cls: "bg-brand-accent text-brand-ink" });
  if (product.isMini) badges.push({ label: "Mini", cls: "bg-white text-primary ring-1 ring-brand-secondary/30" });
  if (badges.length === 0) return null;
  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {badges.map((b) => (
        <span key={b.label} className={cn(base, b.cls)}>
          {b.label}
        </span>
      ))}
    </div>
  );
}

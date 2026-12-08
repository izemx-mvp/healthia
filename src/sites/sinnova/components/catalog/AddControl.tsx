import { Minus, Plus } from "lucide-react";
import { toast } from "sonner";

import type { Product } from "@/data/products";
import { useCart } from "@/lib/stores/cart";
import { cn } from "@/lib/utils";

import { defaultVariant } from "../../lib/protocol";
import { useSnHydrated } from "../../lib/ui-store";

/**
 * "+" button that morphs into a − qty + stepper once the product is in the cart.
 * Products with variants are added with their first option (Komet: first diameter).
 */
export function AddControl({ product, className, tone = "light" }: { product: Product; className?: string; tone?: "light" | "dark" }) {
  const hydrated = useSnHydrated();
  const variant = defaultVariant(product);
  const qty = useCart((s) => s.lines.find((l) => l.slug === product.slug && l.variant === variant)?.quantity ?? 0);
  const add = useCart((s) => s.add);
  const setQuantity = useCart((s) => s.setQuantity);
  const count = hydrated ? qty : 0;
  const open = count > 0;

  if (!product.inStock) {
    return <span className={cn("rounded-full bg-sn-sand-dark px-3 py-1.5 text-xs font-semibold text-sn-ink/70", className)}>Bientôt disponible</span>;
  }

  return (
    <div
      className={cn(
        "relative flex h-11 items-center overflow-hidden rounded-full transition-[width,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        open ? "w-[7.5rem]" : "w-11",
        tone === "dark" ? "bg-sn-cyan text-sn-navy-deep" : "bg-sn-navy text-white",
        className,
      )}
    >
      {open ? (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              setQuantity(product.slug, variant, count - 1);
            }}
            aria-label={`Retirer un ${product.name}`}
            className="grid size-11 shrink-0 place-items-center"
          >
            <Minus className="size-4" />
          </button>
          <span className="sn-num flex-1 text-center text-sm font-semibold" aria-live="polite">
            {count}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              setQuantity(product.slug, variant, count + 1);
            }}
            aria-label={`Ajouter un ${product.name}`}
            className="grid size-11 shrink-0 place-items-center"
          >
            <Plus className="size-4" />
          </button>
        </>
      ) : (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            add(product.slug, 1, variant);
            toast.success(`${product.name} ajouté au panier`, variant ? { description: variant } : undefined);
          }}
          aria-label={`Ajouter ${product.name} au panier`}
          className="grid size-11 shrink-0 place-items-center transition-transform hover:rotate-90"
        >
          <Plus className="size-5" />
        </button>
      )}
    </div>
  );
}

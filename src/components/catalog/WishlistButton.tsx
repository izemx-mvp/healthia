import { Heart } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

import type { Product } from "@/data/products";
import { useHydrated } from "@/lib/stores/ui";
import { useWishlist } from "@/lib/stores/wishlist";
import { cn } from "@/lib/utils";

export function WishlistButton({ product, className }: { product: Product; className?: string }) {
  const hydrated = useHydrated();
  const active = useWishlist((s) => s.slugs.includes(product.slug)) && hydrated;
  const toggle = useWishlist((s) => s.toggle);

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.85 }}
      onClick={(e) => {
        e.preventDefault();
        const added = toggle(product.slug);
        toast.success(added ? "Ajouté à vos favoris" : "Retiré de vos favoris", { description: product.name });
      }}
      aria-pressed={active}
      aria-label={active ? `Retirer ${product.name} des favoris` : `Ajouter ${product.name} aux favoris`}
      className={cn(
        "inline-flex size-9 items-center justify-center rounded-full bg-white/90 text-primary shadow-sm ring-1 ring-black/5 transition-colors hover:bg-white",
        className,
      )}
    >
      <Heart
        className={cn("size-4 transition-colors", active && "fill-brand-secondary text-brand-secondary")}
        strokeWidth={1.5}
      />
    </motion.button>
  );
}

import { Check, ShoppingBag } from "lucide-react";
import { useRef, useState, type RefObject } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import type { Product } from "@/data/products";
import { flyToCart } from "@/lib/fly-to-cart";
import { CountryLink } from "@/lib/links";
import { useCart } from "@/lib/stores/cart";
import { useUi } from "@/lib/stores/ui";
import { cn } from "@/lib/utils";

interface AddToCartButtonProps {
  product: Product;
  quantity?: number;
  variant?: string | undefined;
  /** Element flown to the cart (defaults to the button). */
  flySource?: RefObject<HTMLElement | null>;
  size?: "sm" | "default" | "lg";
  className?: string | undefined;
  /** In cards: products with options link to their page instead. */
  compact?: boolean;
}

export function AddToCartButton({
  product,
  quantity = 1,
  variant,
  flySource,
  size = "default",
  className,
  compact = false,
}: AddToCartButtonProps) {
  const add = useCart((s) => s.add);
  const setCartOpen = useUi((s) => s.setCartOpen);
  const ref = useRef<HTMLButtonElement>(null);
  const [done, setDone] = useState(false);

  if (!product.inStock) {
    return (
      <Button size={size} variant="outline" disabled className={className}>
        Épuisé
      </Button>
    );
  }

  if (compact && product.variants.length > 0) {
    return (
      <Button asChild size={size} variant="outline" className={className}>
        <CountryLink to={`/produit/${product.slug}`}>Choisir une option</CountryLink>
      </Button>
    );
  }

  return (
    <Button
      ref={ref}
      size={size}
      className={cn("relative", className)}
      onClick={(e) => {
        e.preventDefault();
        add(product.slug, quantity, variant);
        flyToCart(flySource?.current ?? ref.current);
        setDone(true);
        window.setTimeout(() => setDone(false), 1400);
        toast.success("Ajouté au panier", {
          description: `${quantity} × ${product.name}${variant ? ` — ${variant}` : ""}`,
          action: { label: "Voir le panier", onClick: () => setCartOpen(true) },
        });
      }}
    >
      {done ? <Check aria-hidden /> : <ShoppingBag aria-hidden strokeWidth={1.5} />}
      {done ? "Ajouté" : "Ajouter au panier"}
    </Button>
  );
}

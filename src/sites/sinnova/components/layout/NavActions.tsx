import { Heart, Search, ShoppingBag, User } from "lucide-react";

import { useAuth } from "@/lib/stores/auth";
import { cartCount, useCart } from "@/lib/stores/cart";
import { useWishlist } from "@/lib/stores/wishlist";
import { cn } from "@/lib/utils";

import { useSnHydrated, useSnUi } from "../../lib/ui-store";
import { SnLink } from "../common/SnLink";

/** Search, account, favourites and cart buttons of the navbar. */
export function NavActions({ dark }: { dark: boolean }) {
  const hydrated = useSnHydrated();
  const count = useCart((s) => cartCount(s.lines));
  const favs = useWishlist((s) => s.slugs.length);
  const { user } = useAuth();
  const setUi = useSnUi((s) => s.set);
  const icon = cn(
    "relative grid size-11 place-items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sn-cyan",
    dark ? "hover:bg-white/10" : "hover:bg-sn-sand-dark/70",
  );

  return (
    <div className="flex items-center gap-0.5">
      <button type="button" className={icon} onClick={() => setUi({ searchOpen: true })} aria-label="Rechercher (Ctrl + K)">
        <Search className="size-5" />
      </button>
      <SnLink to={user ? "/ma/compte" : "/ma/compte/connexion"} className={cn(icon, "hidden sm:grid")} aria-label={user ? "Mon compte" : "Connexion"}>
        <User className="size-5" />
      </SnLink>
      <SnLink to="/ma/favoris" className={cn(icon, "hidden sm:grid")} aria-label={`Favoris${hydrated && favs ? ` (${favs})` : ""}`}>
        <Heart className="size-5" />
        {hydrated && favs > 0 && <span aria-hidden className="absolute right-2.5 top-2.5 size-2 rounded-full bg-sn-cyan" />}
      </SnLink>
      <button
        type="button"
        data-cart-target
        onClick={() => setUi({ cartOpen: true })}
        aria-label={`Panier${hydrated ? `, ${count} article${count > 1 ? "s" : ""}` : ""}`}
        className={cn(
          "ml-1 inline-flex h-11 items-center gap-2 rounded-full pl-4 pr-1.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sn-cyan",
          dark ? "bg-white text-sn-navy-deep" : "bg-sn-navy text-white hover:bg-sn-navy-deep",
        )}
      >
        <ShoppingBag className="size-4" />
        <span className="hidden sm:inline">Panier</span>
        <span
          className={cn(
            "sn-num grid size-8 place-items-center rounded-full text-xs",
            dark ? "bg-sn-navy text-white" : "bg-sn-cyan text-sn-navy-deep",
          )}
        >
          {hydrated ? count : 0}
        </span>
      </button>
    </div>
  );
}

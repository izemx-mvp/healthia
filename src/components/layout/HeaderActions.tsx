import { Heart, Menu, Search, ShoppingBag, UserRound } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";

import { CountryLink } from "@/lib/links";
import { useAuth } from "@/lib/stores/auth";
import { cartCount, useCart } from "@/lib/stores/cart";
import { useHydrated, useUi } from "@/lib/stores/ui";
import { useWishlist } from "@/lib/stores/wishlist";
import { cn } from "@/lib/utils";

const iconBtn =
  "relative inline-flex size-10 items-center justify-center rounded-full text-primary transition-colors hover:bg-accent";

function Count({ value }: { value: number }) {
  return (
    <AnimatePresence>
      {value > 0 && (
        <motion.span
          key={value}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.4, opacity: 0 }}
          className="absolute -right-0.5 -top-0.5 flex min-w-[18px] items-center justify-center rounded-full bg-brand-accent px-1 text-[10px] font-bold leading-[18px] text-brand-ink tabular-nums"
          aria-hidden
        >
          {value}
        </motion.span>
      )}
    </AnimatePresence>
  );
}

function IconLabel({ children }: { children: ReactNode }) {
  return <span className="sr-only">{children}</span>;
}

export function HeaderActions() {
  const hydrated = useHydrated();
  const lines = useCart((s) => s.lines);
  const wishCount = useWishlist((s) => s.slugs.length);
  const { isPro } = useAuth();
  const setSearchOpen = useUi((s) => s.setSearchOpen);
  const setCartOpen = useUi((s) => s.setCartOpen);
  const setMobileMenuOpen = useUi((s) => s.setMobileMenuOpen);
  const count = hydrated ? cartCount(lines) : 0;
  const wishes = hydrated ? wishCount : 0;

  return (
    <div className="flex items-center gap-0.5">
      <button
        type="button"
        onClick={() => setSearchOpen(true)}
        className={cn(iconBtn, "md:w-auto md:gap-2 md:border md:border-input md:bg-card md:pl-3.5 md:pr-2")}
      >
        <Search className="size-[18px]" strokeWidth={1.5} aria-hidden />
        <span className="hidden text-sm text-muted-foreground md:inline">Rechercher</span>
        <kbd className="hidden rounded-md border bg-muted px-1.5 font-sans text-[10px] font-medium text-muted-foreground xl:inline">
          Ctrl K
        </kbd>
        <IconLabel>Rechercher un produit</IconLabel>
      </button>
      <CountryLink to={isPro && hydrated ? "/compte" : "/compte/connexion"} className={cn(iconBtn, "hidden sm:inline-flex")}>
        <UserRound className="size-[18px]" strokeWidth={1.5} aria-hidden />
        {hydrated && isPro && (
          <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-success ring-2 ring-white" aria-hidden />
        )}
        <IconLabel>{isPro && hydrated ? "Mon espace pro" : "Se connecter"}</IconLabel>
      </CountryLink>
      <CountryLink to="/favoris" className={cn(iconBtn, "hidden sm:inline-flex")}>
        <Heart className="size-[18px]" strokeWidth={1.5} aria-hidden />
        <Count value={wishes} />
        <IconLabel>{`Favoris (${wishes})`}</IconLabel>
      </CountryLink>
      <button type="button" onClick={() => setCartOpen(true)} className={iconBtn} data-cart-target>
        <ShoppingBag className="size-[18px]" strokeWidth={1.5} aria-hidden />
        <Count value={count} />
        <IconLabel>{`Ouvrir le panier (${count} article${count > 1 ? "s" : ""})`}</IconLabel>
      </button>
      <button
        type="button"
        onClick={() => setMobileMenuOpen(true)}
        className={cn(iconBtn, "lg:hidden")}
        aria-label="Ouvrir le menu"
      >
        <Menu className="size-5" strokeWidth={1.5} aria-hidden />
      </button>
    </div>
  );
}

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { mainNav } from "../../data/navigation";
import { useSnUi } from "../../lib/ui-store";
import { SnLink } from "../common/SnLink";
import { SnLogo } from "../common/SnLogo";
import { MegaPanel } from "./MegaPanel";
import { NavActions } from "./NavActions";

/** Is a [data-theme="dark"] section under the navbar (y ≈ 40px)? */
function darkUnderNav(): boolean {
  for (const el of document.querySelectorAll<HTMLElement>('[data-theme="dark"]')) {
    const r = el.getBoundingClientRect();
    if (r.top <= 40 && r.bottom >= 40) return true;
  }
  return false;
}

/**
 * Floating pill navbar. Sand glass by default, navy glass over dark sections; hides on
 * scroll down and comes back on scroll up. "Solutions" opens the mega panel (hover or click).
 */
export function Navbar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const setUi = useSnUi((s) => s.set);
  const reduce = useReducedMotion();
  const [dark, setDark] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mega, setMega] = useState(false);
  // Keeps the rounded "open" shape until the panel has finished collapsing.
  const [collapsed, setCollapsed] = useState(true);
  const closeTimer = useRef<number | undefined>(undefined);
  // A click right after the hover opened the panel must not close it again.
  const hoverOpenedAt = useRef(0);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      const y = window.scrollY;
      setDark(darkUnderNav());
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > 160 && y > lastY);
        lastY = y;
      }
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  useEffect(() => setMega(false), [pathname]);
  useEffect(() => {
    if (mega) setCollapsed(false);
  }, [mega]);

  useEffect(() => {
    if (!mega) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMega(false);
    const onDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setMega(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [mega]);

  const openMega = () => {
    window.clearTimeout(closeTimer.current);
    if (!mega) hoverOpenedAt.current = Date.now();
    setMega(true);
  };
  const closeMegaSoon = () => {
    closeTimer.current = window.setTimeout(() => setMega(false), 160);
  };
  const onDark = dark && !mega;

  return (
    <header
      ref={navRef}
      className={cn(
        "fixed inset-x-0 top-3 z-[70] px-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:top-4 md:px-6",
        hidden && !mega && "-translate-y-[130%]",
      )}
      onPointerLeave={closeMegaSoon}
      onPointerEnter={() => window.clearTimeout(closeTimer.current)}
    >
      <div
        className={cn(
          "mx-auto max-w-7xl overflow-hidden border shadow-[0_12px_40px_-20px_rgb(18_24_58/0.45)] backdrop-blur-xl transition-[background-color,border-color] duration-500",
          // No transition on the radius: interpolating from a pill (9999px) made the panel
          // look stuck for half a second before opening.
          mega || !collapsed ? "rounded-[30px]" : "rounded-[30px] md:rounded-[40px]",
          onDark ? "border-white/10 bg-sn-navy-deep/70 text-white" : "border-sn-sand-dark/80 bg-sn-sand-light/80 text-sn-ink",
        )}
      >
        <nav aria-label="Navigation principale" className="flex h-16 items-center gap-2 pl-5 pr-2 md:pl-6">
          <SnLink to="/ma" aria-label="Sinnova, accueil" className="mr-auto shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sn-cyan lg:mr-6">
            <SnLogo light={onDark} className="h-7 md:h-8" />
          </SnLink>
          <ul className="mr-auto hidden items-center gap-1 lg:flex">
            {mainNav.map((item) =>
              item.to === "/ma/solutions" ? (
                <li key={item.to} onPointerEnter={openMega}>
                  <button
                    type="button"
                    aria-expanded={mega}
                    aria-controls="sn-mega"
                    onClick={() => setMega((v) => (v && Date.now() - hoverOpenedAt.current < 700 ? true : !v))}
                    className={cn(
                      "inline-flex h-10 items-center gap-1 rounded-full px-4 text-[0.95rem] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sn-cyan",
                      onDark ? "hover:bg-white/10" : "hover:bg-sn-sand-dark/70",
                      pathname.startsWith("/ma/solutions") && "font-semibold",
                    )}
                  >
                    {item.label}
                    <ChevronDown className={cn("size-4 transition-transform duration-300", mega && "rotate-180")} />
                  </button>
                </li>
              ) : (
                // Six links + actions do not fit at 1024px: quick order shows from xl (it stays in the menu).
                <li key={item.to} className={item.to === "/ma/commande-rapide" ? "hidden xl:block" : undefined}>
                  <SnLink
                    to={item.to}
                    className={cn(
                      "relative inline-flex h-10 items-center rounded-full px-4 text-[0.95rem] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sn-cyan",
                      onDark ? "hover:bg-white/10" : "hover:bg-sn-sand-dark/70",
                    )}
                    activeProps={{ className: "font-semibold after:absolute after:bottom-1.5 after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-sn-cyan" }}
                  >
                    {item.label}
                  </SnLink>
                </li>
              ),
            )}
          </ul>
          <NavActions dark={onDark} />
          <button
            type="button"
            onClick={() => setUi({ menuOpen: true })}
            aria-label="Ouvrir le menu"
            className={cn(
              "grid size-11 place-items-center rounded-full lg:hidden",
              onDark ? "bg-white text-sn-navy-deep" : "bg-sn-navy text-white",
            )}
          >
            <Menu className="size-5" />
          </button>
        </nav>
        <AnimatePresence initial={false} onExitComplete={() => setCollapsed(true)}>
          {mega && (
            <motion.div
              key="sn-mega"
              id="sn-mega"
              initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-sn-sand-dark/80"
              onPointerEnter={openMega}
            >
              <MegaPanel onNavigate={() => setMega(false)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

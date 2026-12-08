import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";

import { Container } from "@/components/common/Container";
import { easeOut } from "@/lib/motion";
import { CountryLink } from "@/lib/links";
import { mainNav } from "@/lib/navigation";
import { cn } from "@/lib/utils";

import { MegaMenuBrands } from "./MegaMenuBrands";
import { MegaMenuUses } from "./MegaMenuUses";

type MegaId = "brands" | "uses";

const linkClass =
  "relative inline-flex h-10 items-center gap-1 rounded-full px-3 text-sm font-medium text-brand-ink/80 transition-colors hover:text-primary data-[status=active]:text-primary data-[status=active]:after:absolute data-[status=active]:after:inset-x-3 data-[status=active]:after:-bottom-0.5 data-[status=active]:after:h-0.5 data-[status=active]:after:rounded-full data-[status=active]:after:bg-brand-gradient";

/** Desktop menu with two mega menus (hover, click, keyboard; Escape closes). */
export function DesktopNav() {
  const [open, setOpen] = useState<MegaId | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => setOpen(null), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const enter = (id: MegaId) => {
    window.clearTimeout(timer.current);
    setOpen(id);
  };
  const leave = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(null), 140);
  };

  return (
    <nav aria-label="Navigation principale" className="hidden lg:block">
      <ul className="flex items-center gap-0.5">
        {mainNav.map((item) =>
          item.mega ? (
            <li key={item.label} onMouseEnter={() => enter(item.mega!)} onMouseLeave={leave}>
              <button
                type="button"
                className={cn(linkClass, open === item.mega && "text-primary")}
                aria-expanded={open === item.mega}
                aria-controls={`mega-${item.mega}`}
                onClick={() => setOpen(open === item.mega ? null : item.mega!)}
              >
                {item.label}
                <ChevronDown
                  className={cn("size-3.5 transition-transform", open === item.mega && "rotate-180")}
                  strokeWidth={1.5}
                  aria-hidden
                />
              </button>
            </li>
          ) : (
            <li key={item.label}>
              <CountryLink to={item.to} className={linkClass} activeOptions={{ exact: item.to === "" }}>
                {item.label}
              </CountryLink>
            </li>
          ),
        )}
      </ul>

      <AnimatePresence>
        {open && (
          <motion.div
            key={open}
            id={`mega-${open}`}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: easeOut }}
            onMouseEnter={() => enter(open)}
            onMouseLeave={leave}
            className="glass absolute inset-x-0 top-full border-b border-white/70 shadow-brand-lg"
          >
            <Container className="py-6">
              {open === "brands" ? (
                <MegaMenuBrands onNavigate={() => setOpen(null)} />
              ) : (
                <MegaMenuUses onNavigate={() => setOpen(null)} />
              )}
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

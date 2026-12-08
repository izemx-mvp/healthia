import { useRouter, useRouterState } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

import { scrollPageTo } from "@/lib/smooth-scroll";

/**
 * Quick 200 ms fade between pages. The first (server-rendered) page is shown as is.
 * On every new page the view starts at the top (Lenis keeps its own scroll position, so the
 * router's reset alone is not enough). Back/forward keeps the browser's restored position,
 * and links to an #anchor are left alone.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const firstPath = useRef(pathname);
  const mounted = useRef(false);
  useEffect(() => {
    mounted.current = true;
  }, []);

  useEffect(() => {
    let popped = false;
    const onPop = () => {
      popped = true;
    };
    window.addEventListener("popstate", onPop);
    const off = router.subscribe("onRendered", (e) => {
      if (!e.pathChanged) return;
      if (popped) {
        popped = false;
        // Keep the restored position, but sync Lenis with it.
        scrollPageTo(window.scrollY);
        return;
      }
      if (e.toLocation.hash) return;
      scrollPageTo(0);
    });
    return () => {
      off();
      window.removeEventListener("popstate", onPop);
    };
  }, [router]);

  const animateIn = mounted.current && pathname !== firstPath.current;

  return (
    <motion.div
      key={pathname}
      initial={animateIn ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  );
}

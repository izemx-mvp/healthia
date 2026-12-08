import type Lenis from "lenis";
import { create } from "zustand";

/** The active Lenis instance (null on mobile, reduced motion, or before it loads). */
export const useLenisStore = create<{ lenis: Lenis | null; setLenis: (l: Lenis | null) => void }>()((set) => ({
  lenis: null,
  setLenis: (lenis) => set({ lenis }),
}));

export const useLenis = () => useLenisStore((s) => s.lenis);

/** Scrolls to the top (smoothly through Lenis when present). */
export function scrollToTop(immediate = false) {
  const lenis = useLenisStore.getState().lenis;
  if (lenis) lenis.scrollTo(0, { immediate });
  else window.scrollTo({ top: 0, behavior: immediate ? "auto" : "smooth" });
}

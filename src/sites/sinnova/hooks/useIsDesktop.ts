import { useEffect, useState } from "react";

/** ≥ 768px with a fine pointer (mouse). `false` during SSR and the first render. */
export function useIsDesktop(query = "(min-width: 768px)"): boolean {
  const [match, setMatch] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatch(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);
  return match;
}

/** Desktop pointer: fine pointer that can hover (custom cursor, magnetic buttons). */
export function useFinePointer(): boolean {
  return useIsDesktop("(min-width: 768px) and (hover: hover) and (pointer: fine)");
}

/** Rich motion allowed: desktop width, no reduced motion. */
export function useRichMotion(): boolean {
  return useIsDesktop("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
}

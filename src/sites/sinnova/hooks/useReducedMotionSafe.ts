import { useEffect, useState } from "react";

/**
 * prefers-reduced-motion, SSR-safe: `true` on the server and on the first client render
 * (so nothing animates before we know), then the real preference.
 */
export function useReducedMotionSafe(): boolean {
  const [reduce, setReduce] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduce;
}

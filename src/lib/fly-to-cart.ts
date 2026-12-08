import { animate } from "motion";

/**
 * Sends a small thumbnail from `source` to the header cart icon ([data-cart-target]).
 * Client only; skipped under prefers-reduced-motion.
 */
export function flyToCart(source: HTMLElement | null): void {
  if (!source || typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const target = document.querySelector<HTMLElement>("[data-cart-target]");
  if (!target) return;

  const from = source.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const size = 56;

  const ghost = source.cloneNode(true) as HTMLElement;
  Object.assign(ghost.style, {
    position: "fixed",
    left: `${from.left + from.width / 2 - size / 2}px`,
    top: `${from.top + from.height / 2 - size / 2}px`,
    width: `${size}px`,
    height: `${size}px`,
    margin: "0",
    zIndex: "70",
    pointerEvents: "none",
    borderRadius: "9999px",
    overflow: "hidden",
    boxShadow: "0 12px 30px -10px rgb(0 0 0 / 0.35)",
  });
  ghost.setAttribute("aria-hidden", "true");
  document.body.appendChild(ghost);

  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);

  void animate(
    ghost,
    { x: [0, dx * 0.6, dx], y: [0, dy - 80, dy], scale: [1, 0.8, 0.25], opacity: [1, 1, 0.4] },
    { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  ).then(() => {
    ghost.remove();
    void animate(target, { scale: [1, 1.18, 1] }, { duration: 0.35 });
  });
}

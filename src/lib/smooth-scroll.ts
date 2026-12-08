/** Shared handle on the active Lenis instance (null when smooth scrolling is off). */
type LenisLike = { scrollTo: (target: number, opts?: { immediate?: boolean; force?: boolean }) => void };

let current: LenisLike | null = null;

export function setLenis(lenis: LenisLike | null) {
  current = lenis;
}

/** Jumps to the top of the page, through Lenis when it is running. */
export function scrollPageTo(top: number) {
  if (current) current.scrollTo(top, { immediate: true, force: true });
  window.scrollTo({ top, left: 0, behavior: "instant" as ScrollBehavior });
}

import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

interface PinnedHorizontalProps {
  children: ReactNode;
  /** Rendered above the track (title, progress…); receives the 0–1 progress. */
  header?: (progress: number) => ReactNode;
  className?: string;
  trackClassName?: string;
  label: string;
}

/**
 * GSAP pinned horizontal scroller (desktop, no reduced motion). Elsewhere the track is a
 * native swipe carousel with scroll-snap. The pinned element sits inside a React-owned
 * wrapper so GSAP's pin-spacer never breaks React's unmount.
 */
export function PinnedHorizontal({ children, header, className, trackClassName, label }: PinnedHorizontalProps) {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const rich = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches;
    if (!rich || window.innerHeight < 640) return;
    setPinned(true);
    let revert: (() => void) | undefined;
    let cancelled = false;
    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      const pin = pinRef.current;
      const track = trackRef.current;
      if (cancelled || !pin || !track) return;
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        const distance = () => Math.max(0, track.scrollWidth - track.clientWidth);
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => setProgress(self.progress),
          },
        });
      }, pin);
      revert = () => ctx.revert();
      ScrollTrigger.refresh();
    })();
    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <div className={className}>
      <div ref={pinRef} className={cn(pinned && "flex h-screen flex-col justify-center overflow-hidden")}>
        {header?.(progress)}
        <div
          ref={trackRef}
          role="region"
          aria-label={label}
          tabIndex={0}
          data-cursor="drag"
          data-lenis-prevent-wheel={pinned ? undefined : true}
          className={cn(
            "flex gap-5 focus-visible:outline-none",
            pinned
              ? "will-change-transform"
              : "no-scrollbar snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth pb-4",
            trackClassName,
          )}
          onScroll={(e) => {
            if (pinned) return;
            const t = e.currentTarget;
            setProgress(t.scrollLeft / Math.max(1, t.scrollWidth - t.clientWidth));
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

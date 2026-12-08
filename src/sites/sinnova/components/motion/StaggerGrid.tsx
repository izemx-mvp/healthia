import { useRef, type ElementType, type ReactNode } from "react";

import { useReveal } from "../../hooks/useReveal";

interface StaggerGridProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Delay between two cards, ms. */
  stagger?: number;
}

/** Grid whose direct children rise in one after the other when the grid enters the viewport. */
export function StaggerGrid({ children, as: Tag = "div", className, stagger = 70 }: StaggerGridProps) {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref, { selector: ":scope > *", stagger, from: { opacity: 0, transform: "translate3d(0, 32px, 0)" } });
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

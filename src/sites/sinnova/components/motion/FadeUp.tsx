import { useRef, type ElementType, type ReactNode } from "react";

import { useReveal } from "../../hooks/useReveal";

interface FadeUpProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  id?: string;
}

/** Fades and rises 24px when scrolled into view (simple fade on mobile, static if reduced motion). */
export function FadeUp({ children, as: Tag = "div", className, delay = 0, id }: FadeUpProps) {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref, { delay });
  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  );
}

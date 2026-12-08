import { useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

import { useMagnetic } from "../../hooks/useMagnetic";

/** Wraps a button or link so it drifts toward the pointer (desktop fine pointers only). */
export function MagneticButton({ children, className, strength = 10 }: { children: ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useMagnetic(ref, strength);
  return (
    <span ref={ref} className={cn("inline-flex will-change-transform", className)}>
      {children}
    </span>
  );
}

import { cn } from "@/lib/utils";

/** Decorative millimetre ruler. */
export function Ruler({ className, label }: { className?: string; label?: string }) {
  return (
    <div aria-hidden="true" className={cn("flex items-end gap-3", className)}>
      <div className="h-3 flex-1 bg-ruler" />
      {label && (
        <span className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-secondary/70">
          {label}
        </span>
      )}
    </div>
  );
}

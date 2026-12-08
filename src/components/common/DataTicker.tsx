import { cn } from "@/lib/utils";

/**
 * Infinite ticker of mono "lab readouts". The list is rendered twice for a seamless loop;
 * the duplicate is hidden from assistive tech. Pauses on hover; static under reduced motion.
 */
export function DataTicker({
  items,
  className,
  tone = "dark",
}: {
  items: string[];
  className?: string;
  tone?: "dark" | "light";
}) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <li key={`${item}-${i}`} className="flex items-center gap-6 pr-6">
          <span
            aria-hidden
            className={cn("size-1.5 rounded-full", tone === "dark" ? "bg-brand-accent" : "bg-brand-secondary")}
          />
          <span className="whitespace-nowrap">{item}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div
      className={cn(
        "relative overflow-hidden text-readout",
        "[mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]",
        className,
      )}
    >
      <div className="animate-ticker flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

const STEPS = ["Coordonnées", "Livraison", "Paiement"];

export function CheckoutSteps({ current }: { current: number }) {
  return (
    <ol className="flex items-center gap-2 sm:gap-4" aria-label="Étapes de la commande">
      {STEPS.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={label} className="flex flex-1 items-center gap-2 sm:gap-3" aria-current={active ? "step" : undefined}>
            <span
              className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-full border-2 font-display text-sm font-bold tabular-nums transition-colors",
                done && "border-primary bg-primary text-white",
                active && "border-primary bg-card text-primary",
                !done && !active && "border-border bg-card text-muted-foreground",
              )}
            >
              {done ? <Check className="size-4" aria-hidden /> : i + 1}
            </span>
            <span className={cn("hidden text-sm font-semibold sm:inline", active || done ? "text-primary" : "text-muted-foreground")}>
              {label}
            </span>
            {i < STEPS.length - 1 && (
              <span className="h-0.5 flex-1 overflow-hidden rounded-full bg-border" aria-hidden>
                <span className={cn("block h-full bg-brand-gradient transition-all duration-500", done ? "w-full" : "w-0")} />
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

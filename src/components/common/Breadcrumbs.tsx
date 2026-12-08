import { ChevronRight } from "lucide-react";

import { CountryLink, type CountryPath } from "@/lib/links";
import { cn } from "@/lib/utils";

export interface Crumb {
  label: string;
  to?: CountryPath;
}

export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  const all: Crumb[] = [{ label: "Accueil", to: "" }, ...items];
  return (
    <nav aria-label="Fil d'Ariane" className={cn("text-xs text-muted-foreground", className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {all.map((c, i) => {
          const last = i === all.length - 1;
          return (
            <li key={`${c.label}-${i}`} className="flex items-center gap-1.5">
              {c.to !== undefined && !last ? (
                <CountryLink to={c.to} className="link-underline hover:text-brand-secondary">
                  {c.label}
                </CountryLink>
              ) : (
                <span aria-current={last ? "page" : undefined} className={cn(last && "font-medium text-primary")}>
                  {c.label}
                </span>
              )}
              {!last && <ChevronRight className="size-3 opacity-50" aria-hidden />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

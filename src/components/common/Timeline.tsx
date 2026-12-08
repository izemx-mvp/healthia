import type { LucideIcon } from "lucide-react";

import { RevealGroup, RevealItem } from "./Reveal";

export interface TimelineStep {
  icon: LucideIcon;
  title: string;
  text: string;
}

/** Horizontal (desktop) / vertical (mobile) numbered timeline joined by a gradient line. */
export function Timeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <RevealGroup as="ul" className="relative grid gap-6 md:grid-cols-4">
      <span aria-hidden className="absolute left-6 top-0 h-full w-0.5 bg-brand-gradient opacity-40 md:left-0 md:top-6 md:h-0.5 md:w-full" />
      {steps.map(({ icon: Icon, title, text }, i) => (
        <RevealItem as="li" key={title} className="relative flex gap-4 md:flex-col">
          <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-brand">
            <Icon className="size-5" strokeWidth={1.5} aria-hidden />
          </span>
          <span>
            <span className="font-display text-xs font-semibold text-brand-secondary tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            <span className="block font-display text-lg font-bold text-primary">{title}</span>
            <span className="mt-1 block text-sm text-muted-foreground">{text}</span>
          </span>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

import { Anchor, Brush, Drill, Layers, Link2, ShieldCheck, Sparkles, type LucideProps } from "lucide-react";

import type { UseIcon as UseIconName } from "@/data/uses";

const icons = {
  link: Link2,
  anchor: Anchor,
  layers: Layers,
  shield: ShieldCheck,
  brush: Brush,
  drill: Drill,
  sparkles: Sparkles,
} satisfies Record<UseIconName, unknown>;

export function UseIcon({ name, ...props }: { name: UseIconName } & LucideProps) {
  const Icon = icons[name];
  return <Icon strokeWidth={1.5} aria-hidden {...props} />;
}

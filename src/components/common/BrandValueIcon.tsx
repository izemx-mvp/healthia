import {
  BadgeCheck,
  HeartHandshake,
  PackageCheck,
  ShieldCheck,
  Target,
  Truck,
  type LucideIcon,
} from "lucide-react";

import type { BrandIconKey } from "@/config/brands/types";

const icons: Record<BrandIconKey, LucideIcon> = {
  shield: ShieldCheck,
  package: PackageCheck,
  handshake: HeartHandshake,
  target: Target,
  badge: BadgeCheck,
  truck: Truck,
};

/** Icon for a value declared in a brand config. */
export function BrandValueIcon({ icon, className }: { icon: BrandIconKey; className?: string }) {
  const Icon = icons[icon];
  return <Icon className={className} strokeWidth={1.5} aria-hidden />;
}

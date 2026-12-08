import type { FallbackKind } from "@/data/media";
import { cn } from "@/lib/utils";

import { CountryMap } from "./CountryMap";
import { BottleArt } from "./BottleArt";
import { BurArt } from "./BurArt";
import { EnamelArt } from "./EnamelArt";
import { KitArt } from "./KitArt";
import { RibbonArt } from "./RibbonArt";
import { SyringeArt } from "./SyringeArt";
import { ToothArt } from "./ToothArt";

export function FallbackArt({
  kind,
  label,
  className,
}: {
  kind: FallbackKind;
  label?: string | undefined;
  className?: string | undefined;
}) {
  const art = "h-full w-full";
  const labelProps = label ? { label } : {};
  switch (kind) {
    case "syringe":
      return <SyringeArt className={cn(art, className)} {...labelProps} />;
    case "bottle":
      return <BottleArt className={cn(art, className)} {...labelProps} />;
    case "kit":
      return <KitArt className={cn(art, className)} {...labelProps} />;
    case "bur":
      return <BurArt className={cn(art, className)} />;
    case "tooth":
      return <ToothArt className={cn(art, className)} />;
    case "enamel":
      return <EnamelArt className={cn(art, className)} />;
    case "map":
      return (
        <div className={cn("flex h-full w-full items-center justify-center p-6", className)}>
          <CountryMap className="max-h-full" />
        </div>
      );
    case "ribbon":
      return (
        <div className={cn("relative h-full w-full bg-enamel", className)}>
          <RibbonArt className="absolute inset-0 h-full w-full" />
        </div>
      );
  }
}

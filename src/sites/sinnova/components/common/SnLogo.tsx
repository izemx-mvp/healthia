import { sinnova } from "@/config/brands/sinnova";
import { cn } from "@/lib/utils";

/** Sinnova logo; `light` renders it white for navy backgrounds. */
export function SnLogo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <img
      src={sinnova.logo}
      alt="Sinnova"
      width={968}
      height={270}
      className={cn("h-8 w-auto transition-[filter] duration-300", light && "brightness-0 invert", className)}
    />
  );
}

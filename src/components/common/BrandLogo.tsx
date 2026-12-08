import { useBrand } from "@/lib/brand-context";
import { cn } from "@/lib/utils";

export function BrandLogo({ className, variant = "full" }: { className?: string; variant?: "full" | "mark" }) {
  const brand = useBrand();
  if (variant === "mark") {
    return (
      <img
        src={brand.logoMark}
        alt=""
        width={64}
        height={64}
        className={cn("h-8 w-8 object-contain", className)}
        decoding="async"
      />
    );
  }
  return (
    <img
      src={brand.logo}
      alt={brand.name}
      width={brand.logoWidth}
      height={brand.logoHeight}
      className={cn("h-9 w-auto object-contain", className)}
      decoding="async"
    />
  );
}

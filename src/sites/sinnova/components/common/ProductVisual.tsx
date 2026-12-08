import { productMedia } from "@/data/media";
import { hasImage, imageSize } from "@/lib/images";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

import { FallbackArt } from "./FallbackArt";

/** Product photo, or the Sinnova line drawing of its form (syringe, bottle, kit, bur). */
export function ProductVisual({
  product,
  className,
  tone = "sand",
  priority = false,
}: {
  product: Product;
  className?: string;
  tone?: "navy" | "sand";
  priority?: boolean;
}) {
  const m = productMedia(product);
  if (hasImage(m.src)) {
    const [width, height] = imageSize(m.src, [800, 800]);
    return (
      <img
        src={m.src}
        alt={m.alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={cn("object-contain", className)}
      />
    );
  }
  return (
    <div role="img" aria-label={m.alt} className={cn("overflow-hidden", className)}>
      <FallbackArt kind={product.form} tone={tone} className="size-full" />
    </div>
  );
}

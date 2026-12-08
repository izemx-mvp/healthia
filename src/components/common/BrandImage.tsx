import { getMedia, isDelivered, mediaSize, productMedia, type MediaSlot } from "@/data/media";
import { hasImage, imageSize } from "@/lib/images";
import type { Product } from "@/data/products";
import { getManufacturer } from "@/data/manufacturers";
import { cn } from "@/lib/utils";

import { FallbackArt } from "./FallbackArt";

interface BrandImageProps {
  /** Key of a slot in src/data/media.ts, e.g. "dz/hero" or "uses/adhesifs". */
  slot?: string;
  product?: Product;
  className?: string;
  imgClassName?: string;
  fit?: "cover" | "contain";
  priority?: boolean;
  /** Overrides the slot alt text. Pass "" for decorative images. */
  alt?: string;
  /** Overrides the slot's object-position. */
  position?: string;
  sizes?: string;
}

/**
 * The only way the site renders an image: the real file when it exists in /public/images
 * (image manifest), otherwise a finished SVG illustration — never a broken image. Slots with
 * a mobileSrc are served through <picture> (portrait file below 768px).
 */
export function BrandImage({
  slot,
  product,
  className,
  imgClassName,
  fit = "cover",
  priority = false,
  alt,
  position,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: BrandImageProps) {
  const media: MediaSlot | undefined = product
    ? productMedia(product)
    : slot
      ? getMedia(slot)
      : undefined;
  if (!media) return null;
  const altText = alt ?? media.alt;

  if (isDelivered(media)) {
    const [width, height] = mediaSize(media.src);
    const mobile = hasImage(media.mobileSrc) ? media.mobileSrc : undefined;
    const img = (
      <img
        src={media.src}
        alt={altText}
        width={width}
        height={height}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        style={{ objectPosition: position ?? media.position ?? "50% 50%" }}
        className={cn(
          "h-full w-full",
          fit === "cover" ? "object-cover" : "object-contain",
          imgClassName,
        )}
      />
    );
    return (
      <div className={cn("overflow-hidden", className)}>
        {mobile ? (
          <picture className="contents">
            <source
              media="(max-width: 767px)"
              srcSet={mobile}
              width={imageSize(mobile)[0]}
              height={imageSize(mobile)[1]}
            />
            {img}
          </picture>
        ) : (
          img
        )}
      </div>
    );
  }

  const label = product ? getManufacturer(product.brand)?.shortName.toUpperCase() : undefined;
  return (
    <div
      className={cn("overflow-hidden", className)}
      role={altText ? "img" : undefined}
      aria-label={altText || undefined}
      aria-hidden={altText ? undefined : true}
    >
      <FallbackArt kind={media.fallback} className={imgClassName} {...(label ? { label } : {})} />
    </div>
  );
}

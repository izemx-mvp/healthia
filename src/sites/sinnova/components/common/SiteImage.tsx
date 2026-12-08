import { hasImage, imageSize } from "@/lib/images";
import { cn } from "@/lib/utils";

import { snMedia, type SnMediaKey } from "../../data/media";
import { FallbackArt } from "./FallbackArt";

interface SiteImageProps {
  slot: SnMediaKey;
  /** Classes of the frame (size, aspect ratio, radius). The image always covers it. */
  className?: string;
  imgClassName?: string;
  tone?: "navy" | "sand";
  /** Above-the-fold image: eager, high priority. Everything else is lazy. */
  priority?: boolean;
  sizes?: string;
  /** Overrides the slot alt; "" for decorative images. */
  alt?: string;
  position?: string;
}

/**
 * Image slot of the Sinnova site: the delivered file (object-fit cover, explicit size, portrait
 * variant below 768px when the slot has one), or the brand illustration until it exists.
 */
export function SiteImage({ slot, className, imgClassName, tone = "navy", priority = false, sizes = "100vw", alt, position }: SiteImageProps) {
  const m: (typeof snMedia)[SnMediaKey] & { mobileSrc?: string; position?: string } = snMedia[slot];
  const label = alt ?? m.alt;
  if (!hasImage(m.src)) {
    return (
      <div
        {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
        className={cn("overflow-hidden rounded-[24px]", className)}
      >
        <FallbackArt kind={m.fallback} tone={tone} className="size-full" />
      </div>
    );
  }
  const [width, height] = imageSize(m.src);
  const mobile = hasImage(m.mobileSrc) ? m.mobileSrc : undefined;
  const img = (
    <img
      src={m.src}
      alt={label}
      width={width}
      height={height}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      {...(priority ? { fetchPriority: "high" as const } : {})}
      style={{ objectPosition: position ?? m.position ?? "50% 50%" }}
      className={cn("size-full object-cover", imgClassName)}
    />
  );
  return (
    <div className={cn("overflow-hidden rounded-[24px] bg-sn-navy-deep", className)}>
      {mobile ? (
        <picture className="contents">
          <source media="(max-width: 767px)" srcSet={mobile} width={imageSize(mobile)[0]} height={imageSize(mobile)[1]} />
          {img}
        </picture>
      ) : (
        img
      )}
    </div>
  );
}

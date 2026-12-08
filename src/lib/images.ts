import { imageManifest } from "@/generated/image-manifest";

/**
 * Delivered images come from src/generated/image-manifest.ts, regenerated from public/images
 * on dev start, on file add/remove and on build. A slot shows its file only when it is listed.
 */
export function hasImage(src: string | undefined): src is string {
  return Boolean(src) && Object.prototype.hasOwnProperty.call(imageManifest, src as string);
}

/** Real pixel size of a delivered image (for width/height attributes), or the given default. */
export function imageSize(
  src: string,
  fallback: readonly [number, number] = [1200, 900],
): readonly [number, number] {
  return imageManifest[src] ?? fallback;
}

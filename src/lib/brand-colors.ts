/**
 * Reads --brand-* tokens from the DOM and converts them (oklch…) to "rgb(r, g, b)"
 * through a 1×1 canvas, so WebGL code uses the active brand's palette. Client only.
 */
export interface BrandPalette {
  primary: string;
  secondary: string;
  accent: string;
  tint: string;
}

function toRgb(value: string): string {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return value;
  ctx.fillStyle = "rgb(0, 0, 0)";
  ctx.fillStyle = value;
  ctx.fillRect(0, 0, 1, 1);
  const [r = 0, g = 0, b = 0] = ctx.getImageData(0, 0, 1, 1).data;
  return `rgb(${r}, ${g}, ${b})`;
}

export function readBrandPalette(el: Element): BrandPalette {
  const css = getComputedStyle(el);
  const get = (name: string) => toRgb(css.getPropertyValue(name).trim());
  return {
    primary: get("--brand-primary"),
    secondary: get("--brand-secondary"),
    accent: get("--brand-accent"),
    tint: get("--brand-tint"),
  };
}

export function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

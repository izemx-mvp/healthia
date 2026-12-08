import { cn } from "@/lib/utils";

/**
 * SVG fallback of the hero: an S-shaped ribbon wrapping a tooth outline, cyan → navy.
 * Used on mobile, with reduced motion, without WebGL, and while the 3D chunk loads.
 */
export function RibbonSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 600" className={cn("pointer-events-none", className)} aria-hidden>
      <defs>
        <linearGradient id="sn-hero-ribbon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1AB6E8" />
          <stop offset="0.45" stopColor="#177DC1" />
          <stop offset="1" stopColor="#273482" />
        </linearGradient>
      </defs>
      <path
        d="M300 150c-40 0-66-22-108-22-62 0-92 46-86 112 7 78 30 214 76 214 42 0 34-110 118-110s76 110 118 110c46 0 69-136 76-214 6-66-24-112-86-112-42 0-68 22-108 22z"
        fill="none"
        stroke="rgb(255 255 255 / 0.22)"
        strokeWidth="2"
      />
      <path
        d="M120 470C40 380 120 280 260 300s250-60 170-170C380 60 250 70 200 120"
        fill="none"
        stroke="url(#sn-hero-ribbon)"
        strokeWidth="46"
        strokeLinecap="round"
        opacity="0.95"
      />
      <path
        d="M120 470C40 380 120 280 260 300s250-60 170-170C380 60 250 70 200 120"
        fill="none"
        stroke="rgb(255 255 255 / 0.35)"
        strokeWidth="2"
        strokeLinecap="round"
        transform="translate(-6 -10)"
      />
      <circle cx="470" cy="90" r="14" fill="#1AB6E8" />
    </svg>
  );
}

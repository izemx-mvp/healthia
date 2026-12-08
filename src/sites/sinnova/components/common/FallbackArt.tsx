import { useId } from "react";

import type { SnFallback } from "../../data/media";

/**
 * Brand illustrations used until real photos are delivered: navy field, cyan ribbon,
 * simple line drawings of the object. Never faces. Purely decorative.
 */
export function FallbackArt({ kind, tone = "navy", className }: { kind: SnFallback; tone?: "navy" | "sand"; className?: string }) {
  const id = useId().replace(/:/g, "");
  const dark = tone === "navy";
  const stroke = dark ? "#FFFFFF" : "#273482";
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden role="presentation">
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={dark ? "#273482" : "#FBF8F3"} />
          <stop offset="1" stopColor={dark ? "#141B52" : "#E9E0D3"} />
        </linearGradient>
        <radialGradient id={`r${id}`} cx="0.72" cy="0.28" r="0.6">
          <stop offset="0" stopColor="#1AB6E8" stopOpacity={dark ? 0.45 : 0.3} />
          <stop offset="1" stopColor="#1AB6E8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#g${id})`} />
      <rect width="400" height="300" fill={`url(#r${id})`} />
      <path
        d="M-20 250 C 80 140, 160 330, 250 190 S 380 40, 430 90"
        fill="none"
        stroke="#1AB6E8"
        strokeWidth="2"
        strokeOpacity="0.8"
      />
      <g fill="none" stroke={stroke} strokeOpacity={dark ? 0.85 : 0.75} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {kind === "syringe" && (
          <g transform="rotate(-28 200 150)">
            <rect x="120" y="134" width="150" height="32" rx="10" />
            <path d="M270 142h34l18 8-18 8h-34M120 140h-22v20h22M98 136v28M150 134v32M180 134v32" />
          </g>
        )}
        {kind === "bottle" && (
          <g>
            <rect x="160" y="120" width="80" height="120" rx="18" />
            <path d="M178 120v-22h44v22M186 98V76h28v22M176 170h48" />
          </g>
        )}
        {kind === "kit" && (
          <g>
            <rect x="110" y="110" width="180" height="120" rx="16" />
            <path d="M110 140h180M150 160v50M200 160v50M250 160v50" />
          </g>
        )}
        {kind === "bur" && (
          <g transform="rotate(-35 200 150)">
            <path d="M110 150h150M260 142l40 8-40 8z" />
            <rect x="80" y="142" width="30" height="16" rx="4" />
          </g>
        )}
        {(kind === "tooth" || kind === "ribbon") && (
          <path d="M160 100c-30 0-40 30-34 60 6 28 14 70 30 70 14 0 12-40 44-40s30 40 44 40c16 0 24-42 30-70 6-30-4-60-34-60-16 0-26 10-40 10s-24-10-40-10z" />
        )}
        {kind === "map" && (
          <g>
            <path d="M120 90l50-20 60 20 50-20v140l-50 20-60-20-50 20z M170 70v140M230 90v140" />
            <circle cx="205" cy="140" r="8" fill="#1AB6E8" stroke="none" />
          </g>
        )}
        {kind === "atelier" && (
          <g>
            <path d="M90 220h220M110 220v-50h80v50M210 220v-50h80v50" />
            <path d="M150 170v-40l30-20M250 170v-40l30-20" />
            <circle cx="186" cy="106" r="8" />
            <circle cx="286" cy="106" r="8" />
          </g>
        )}
      </g>
      <circle cx="322" cy="62" r="7" fill="#1AB6E8" />
    </svg>
  );
}

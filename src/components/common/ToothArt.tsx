import type { ArtProps } from "./art-types";

/** Line-art molar with measurement ticks. */
export function ToothArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" fill="none">
      <path
        d="M58 40c14-10 30-6 42 2 12-8 28-12 42-2 16 12 16 40 8 60-6 15-6 30-10 50-3 14-14 16-18 2-4-14-6-34-22-34s-18 20-22 34c-4 14-15 12-18-2-4-20-4-35-10-50-8-20-8-48 8-60z"
        className="fill-white stroke-brand-primary"
        strokeWidth="1.5"
      />
      <path d="M72 52c8-4 18-2 28 4 10-6 20-8 28-4" className="stroke-brand-accent" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M100 56v34" className="stroke-brand-secondary/40" strokeWidth="1" strokeDasharray="2 3" />
      {/* ruler */}
      <g className="stroke-brand-secondary/60" strokeWidth="1">
        <path d="M170 36v128" />
        {Array.from({ length: 17 }, (_, i) => (
          <path key={i} d={`M170 ${36 + i * 8}h${i % 5 === 0 ? -10 : -5}`} />
        ))}
      </g>
    </svg>
  );
}

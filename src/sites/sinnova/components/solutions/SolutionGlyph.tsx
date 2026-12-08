/** Line glyph of each solution (1–6), drawn in currentColor with a cyan accent dot. */
export function SolutionGlyph({ motif, className }: { motif: number; className?: string }) {
  const paths: Record<number, string> = {
    // incisor
    1: "M14 6c-4 0-6 3-6 8 0 8 3 20 8 20s3-8 8-8 3 8 8 8 8-12 8-20c0-5-2-8-6-8-3 0-6 2-10 2s-7-2-10-2z",
    // molar with cavity
    2: "M10 8c-3 2-4 6-3 11 1 6 3 15 7 15 3 0 2-6 6-6s3 6 6 6c4 0 6-9 7-15 1-5 0-9-3-11-3-2-6 0-10 0s-7-2-10 0zM16 16h8",
    // veneer
    3: "M12 6c-3 0-5 3-5 7 0 9 4 21 13 21s13-12 13-21c0-4-2-7-5-7M16 8c2 6 2 18 4 24",
    // crown
    4: "M8 14l6-7 6 5 6-5 6 7-3 18H11zM11 24h18",
    // pulp
    5: "M14 6c-4 0-6 3-6 8 0 8 3 20 8 20s3-8 8-8 3 8 8 8 8-12 8-20c0-5-2-8-6-8M20 12v10",
    // repair
    6: "M8 14l6-7 6 5 6-5 6 7-3 18H11zM18 14l4 6-3 3 4 6",
  };
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[motif] ?? paths[1]} />
      <circle cx="33" cy="7" r="3" fill="var(--sn-cyan)" stroke="none" />
    </svg>
  );
}

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type PointerEvent, type RefObject } from "react";

import { BrandImage } from "@/components/common/BrandImage";
import { ProductBadges } from "@/components/catalog/ProductBadges";
import type { Product } from "@/data/products";
import { useFinePointer } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

const VIEWS = [
  { id: "face", label: "Vue de face", frame: "bg-studio", inner: "p-10" },
  { id: "detail", label: "Détail", frame: "bg-studio", inner: "scale-[1.7] p-10" },
  { id: "contexte", label: "Conditionnement", frame: "bg-enamel", inner: "p-20" },
] as const;

/** Main image with smooth hover zoom (follows the pointer) and view thumbnails. */
export function ProductGallery({ product, imageRef }: { product: Product; imageRef: RefObject<HTMLDivElement | null> }) {
  const [view, setView] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const fine = useFinePointer();
  const frameRef = useRef<HTMLDivElement>(null);
  const current = VIEWS[view]!;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!fine || !frameRef.current) return;
    const r = frameRef.current.getBoundingClientRect();
    setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };

  return (
    <div className="lg:sticky lg:top-28">
      <div
        ref={frameRef}
        onPointerMove={onMove}
        onPointerLeave={() => setZoom(null)}
        className={cn("scan-hover relative aspect-square overflow-hidden rounded-[2rem] border border-white/80 ring-1 ring-brand-secondary/10 shadow-brand", current.frame, fine && "cursor-zoom-in")}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="h-full w-full"
          >
            <div
              ref={imageRef}
              className="h-full w-full transition-transform duration-300 ease-out"
              style={zoom ? { transform: "scale(1.8)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
            >
              <BrandImage product={product} fit="contain" priority className="h-full w-full" imgClassName={current.inner} />
            </div>
          </motion.div>
        </AnimatePresence>
        <ProductBadges product={product} className="absolute left-4 top-4" />
        <div className="pointer-events-none absolute inset-x-6 bottom-4 h-2 bg-ruler opacity-50" aria-hidden />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,transparent,color-mix(in_oklch,var(--brand-accent)_10%,transparent))]" />
        <span className="pointer-events-none absolute bottom-4 right-4 rounded-full bg-white/80 px-2.5 py-1 font-mono text-[10px] text-primary backdrop-blur">
          {String(view + 1).padStart(2, "0")} / {String(VIEWS.length).padStart(2, "0")} · {current.label.toUpperCase()}
        </span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-3" role="tablist" aria-label="Vues du produit">
        {VIEWS.map((v, i) => (
          <button
            key={v.id}
            type="button"
            role="tab"
            aria-selected={i === view}
            aria-label={v.label}
            onClick={() => setView(i)}
            className={cn(
              "aspect-square overflow-hidden rounded-2xl border-2 transition-colors",
              v.frame,
              i === view ? "border-brand-secondary" : "border-transparent hover:border-brand-secondary/40",
            )}
          >
            <BrandImage product={product} alt="" fit="contain" className="h-full w-full" imgClassName={v.inner} />
          </button>
        ))}
      </div>
    </div>
  );
}

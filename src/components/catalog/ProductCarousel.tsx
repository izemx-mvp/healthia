import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";

import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

import { ProductCard } from "./ProductCard";

interface ProductCarouselProps {
  products: Product[];
  label: string;
  className?: string;
  header?: ReactNode;
}

/** Horizontal carousel: native scroll-snap, mouse drag and arrow buttons. */
export function ProductCarousel({ products, label, className, header }: ProductCarouselProps) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [progress, setProgress] = useState(0);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 1);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    drag.current = { x: e.clientX, left: ref.current.scrollLeft, moved: false };
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const el = ref.current;
    if (!d || !el) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) {
      d.moved = true;
      el.style.scrollSnapType = "none";
      el.scrollLeft = d.left - dx;
    }
  };
  const onUp = () => {
    if (ref.current) ref.current.style.scrollSnapType = "";
    window.setTimeout(() => (drag.current = null), 0);
  };

  const arrow =
    "glass-card inline-flex size-12 items-center justify-center rounded-full text-primary transition-colors hover:bg-primary hover:text-white disabled:pointer-events-none disabled:opacity-40";

  return (
    <div className={className}>
      <div className="mb-6 flex items-end justify-between gap-6">
        <div className="flex-1">{header}</div>
        <div className="hidden shrink-0 gap-2 sm:flex">
          <button type="button" className={arrow} onClick={() => scroll(-1)} disabled={edges.start} aria-label="Produits précédents">
            <ArrowLeft className="size-4" strokeWidth={1.5} />
          </button>
          <button type="button" className={arrow} onClick={() => scroll(1)} disabled={edges.end} aria-label="Produits suivants">
            <ArrowRight className="size-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
      <div
        ref={ref}
        role="region"
        aria-roledescription="carrousel"
        aria-label={label}
        tabIndex={0}
        onScroll={update}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        onClickCapture={(e) => {
          if (drag.current?.moved) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 pt-1 sm:-mx-8 sm:px-8 md:cursor-grab"
      >
        {products.map((p) => (
          <div key={p.slug} className={cn("w-[72%] shrink-0 snap-start sm:w-[44%] md:w-[31%] lg:w-[23.5%]")}>
            <ProductCard product={p} />
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-4" aria-hidden>
        <div className="relative h-px flex-1 bg-brand-secondary/15">
          <div className="beam absolute inset-y-0 left-0 h-px transition-[width] duration-300" style={{ width: `${Math.max(8, progress * 100)}%` }} />
        </div>
        <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
          {String(products.length).padStart(2, "0")} RÉF.
        </span>
      </div>
    </div>
  );
}

import { useState } from "react";

import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

import { ProductVisual } from "../common/ProductVisual";

/**
 * Sticky gallery. A single visual per product today (photo or line drawing); two framings
 * (sand and navy) give the thumbnails something to switch between until real photos arrive.
 */
export function ProductGallery({ product }: { product: Product }) {
  const views = [
    { id: "sand", label: "Vue claire", tone: "sand" as const },
    { id: "navy", label: "Vue sombre", tone: "navy" as const },
  ];
  const [current, setCurrent] = useState(views[0]!.id);
  const view = views.find((v) => v.id === current) ?? views[0]!;

  return (
    <div className="lg:sticky lg:top-28">
      <div className="overflow-hidden rounded-[32px] ring-1 ring-sn-sand-dark">
        <ProductVisual product={product} tone={view.tone} priority className="aspect-square w-full" />
      </div>
      <div role="tablist" aria-label="Vues du produit" className="mt-3 flex gap-3">
        {views.map((v) => (
          <button
            key={v.id}
            type="button"
            role="tab"
            aria-selected={v.id === current}
            aria-label={v.label}
            onClick={() => setCurrent(v.id)}
            className={cn("overflow-hidden rounded-[18px] ring-2 transition", v.id === current ? "ring-sn-navy" : "ring-transparent opacity-70 hover:opacity-100")}
          >
            <ProductVisual product={product} tone={v.tone} className="size-20" />
          </button>
        ))}
      </div>
    </div>
  );
}

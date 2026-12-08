import { useMemo } from "react";

import { countryMaps, type CountryMapData } from "@/data/maps";
import { useBrand } from "@/lib/brand-context";
import { cn } from "@/lib/utils";

function prepare(map: CountryMapData) {
  const { lonOffset, latTop, scale } = map.projection;
  const project = (lon: number, lat: number) => ({
    x: (lon + lonOffset) * scale,
    y: (latTop - lat) * scale,
  });
  const path =
    map.outline
      .map(([lon, lat], i) => {
        const { x, y } = project(lon, lat);
        return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(" ") + "Z";
  const hub = project(map.hub.lon, map.hub.lat);
  const points = map.points
    .map((p) => ({ ...p, ...project(p.lon, p.lat) }))
    .sort((a, b) => Math.hypot(a.x - hub.x, a.y - hub.y) - Math.hypot(b.x - hub.x, b.y - hub.y));
  return { path, hub, points };
}

/** Map data (outline, points, labels) of the active brand. */
export function useCountryMap() {
  const brand = useBrand();
  return countryMaps[brand.id];
}

interface CountryMapProps {
  className?: string | undefined;
  /** 0–1: share of points lit, from the warehouse outward. */
  progress?: number;
  title?: string;
}

/** Line-art map of the active brand's country; points light up from the warehouse outward. */
export function CountryMap({ className, progress = 1, title }: CountryMapProps) {
  const map = useCountryMap();
  const { path, hub, points } = useMemo(() => prepare(map), [map]);
  const litCount = Math.round(progress * points.length);

  return (
    <svg
      viewBox={`0 0 ${map.width} ${map.height}`}
      className={cn("h-auto w-full", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path
        d={path}
        className="fill-brand-tint/60 stroke-brand-secondary"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {points.map((p, i) => {
        const lit = i < litCount;
        return (
          <circle
            key={p.id}
            cx={p.x}
            cy={p.y}
            r={lit ? 3.2 : 2}
            className={cn(
              "transition-all duration-500",
              lit ? "fill-brand-accent" : "fill-brand-primary/20",
            )}
            style={{ transitionDelay: `${Math.min(i, 68) * 12}ms` }}
          >
            <title>{p.label}</title>
          </circle>
        );
      })}
      <circle
        cx={hub.x}
        cy={hub.y}
        r="6"
        className="fill-none stroke-brand-primary"
        strokeWidth="1.5"
      />
      <circle cx={hub.x} cy={hub.y} r="2.5" className="fill-brand-primary" />
    </svg>
  );
}

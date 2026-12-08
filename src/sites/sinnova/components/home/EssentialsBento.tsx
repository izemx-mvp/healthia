import { getProductsBySlugs } from "@/lib/catalog";

import { ProductCard } from "../catalog/ProductCard";
import { SectionHeading } from "../common/SectionHeading";
import { SnButtonLink } from "../common/SnButton";
import { StaggerGrid } from "../motion/StaggerGrid";

const slugs = ["theracal-lc", "all-bond-universal", "palfique-lx5", "komet-862", "select-hv-etch", "choice-2-veneer-cement"];

/** 12-column bento placement for the six essentials (first one is the hero card). */
const spans = [
  "md:col-span-6 lg:col-span-6 lg:row-span-2",
  "md:col-span-3 lg:col-span-3",
  "md:col-span-3 lg:col-span-3",
  "md:col-span-4 lg:col-span-2",
  "md:col-span-4 lg:col-span-2",
  "md:col-span-4 lg:col-span-2",
];

/** S5 — "Les essentiels des cabinets marocains" bento. */
export function EssentialsBento() {
  const products = getProductsBySlugs(slugs, "ma");
  return (
    <section aria-label="Les essentiels des cabinets marocains" className="mx-auto max-w-7xl px-6 py-28 md:py-36">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Best-sellers"
          lines={["Les essentiels des", <span key="c" className="text-sn-blue">cabinets marocains.</span>]}
        />
        <SnButtonLink to="/ma/catalogue" variant="outline">
          Tout le catalogue
        </SnButtonLink>
      </div>
      <StaggerGrid className="mt-14 grid gap-4 md:grid-cols-6 lg:grid-cols-12">
        {products.map((p, i) => (
          <ProductCard key={p.slug} product={p} large={i === 0} className={spans[i] ?? ""} />
        ))}
      </StaggerGrid>
    </section>
  );
}

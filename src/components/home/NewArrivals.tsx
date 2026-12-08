import { ProductCarousel } from "@/components/catalog/ProductCarousel";
import { Container } from "@/components/common/Container";
import { SectionHeader } from "@/components/common/SectionHeader";
import { useBrand } from "@/lib/brand-context";
import { getProducts, sortProducts } from "@/lib/catalog";
import { CountryLink } from "@/lib/links";

export function NewArrivals() {
  const brand = useBrand();
  const products = sortProducts(
    getProducts(brand.id).filter((p) => p.isNew),
    "featured",
    brand.id,
  );
  if (products.length === 0) return null;

  return (
    <section className="overflow-hidden py-20 sm:py-24" aria-labelledby="new-title">
      <Container>
        <ProductCarousel
          products={products}
          label="Nouveautés 2026"
          header={
            <SectionHeader
              number="03"
              eyebrow="Nouveautés 2026"
              title={<span id="new-title">Les dernières arrivées en stock</span>}
              description={
                <>
                  Composites PALFIQUE de Tokuyama et système All-Bond 3.{" "}
                  <CountryLink to="/boutique" className="font-semibold text-brand-secondary link-underline">
                    Tout le catalogue
                  </CountryLink>
                </>
              }
            />
          }
        />
      </Container>
    </section>
  );
}

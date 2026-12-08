import { BrandLogo } from "@/components/common/BrandLogo";
import { BrandValueIcon } from "@/components/common/BrandValueIcon";
import { Container } from "@/components/common/Container";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { SectionHeader } from "@/components/common/SectionHeader";
import { useBrand } from "@/lib/brand-context";

/** "<Brand> en bref": name story and three values. Rendered only when the brand config has `home.intro`. */
export function BrandIntro() {
  const brand = useBrand();
  const intro = brand.home.intro;
  if (!intro) return null;

  return (
    <section className="py-20 sm:py-24" aria-labelledby="intro-title">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <SectionHeader
            eyebrow={intro.eyebrow}
            title={<span id="intro-title">{intro.title}</span>}
          />
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">{intro.text}</p>
          <div className="mt-8 flex items-center gap-5 rounded-3xl border bg-card p-5 shadow-brand">
            <BrandLogo variant="mark" className="size-16" />
            <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-display text-2xl font-extrabold text-primary">
              <span>
                <span lang="ar" className="mr-1.5 font-sans font-semibold text-brand-secondary">
                  سنّ
                </span>
                sinn
              </span>
              <span className="text-brand-accent" aria-hidden>
                +
              </span>
              <span>innovation</span>
            </p>
          </div>
        </div>
        <RevealGroup as="ul" className="grid gap-4">
          {intro.values.map((v) => (
            <RevealItem
              as="li"
              key={v.title}
              className="flex gap-5 rounded-3xl border bg-enamel p-6"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
                <BrandValueIcon icon={v.icon} className="size-5" />
              </span>
              <span>
                <span className="block font-display text-xl font-extrabold text-primary">
                  {v.title}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">{v.text}</span>
              </span>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}

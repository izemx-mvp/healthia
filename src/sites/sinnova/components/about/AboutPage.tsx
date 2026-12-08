import { sinnova } from "@/config/brands/sinnova";

import { GroupBand } from "../home/GroupBand";
import { PageHero } from "../common/PageHero";
import { SectionHeading } from "../common/SectionHeading";
import { SiteImage } from "../common/SiteImage";
import { FadeUp } from "../motion/FadeUp";
import { ParallaxImage } from "../motion/ParallaxImage";
import { StaggerGrid } from "../motion/StaggerGrid";
import { SupplyTimeline } from "./SupplyTimeline";

/** /ma/a-propos */
export function AboutPage() {
  const a = sinnova.about;
  return (
    <>
      <PageHero
        eyebrow="À propos"
        crumbs={[{ label: "À propos" }]}
        lines={["Sinn + Innovation.", <span key="b" className="text-sn-blue">Une nouvelle adresse au Maroc.</span>]}
        intro={a.description}
        image="about/hero"
      />
      <section aria-label={a.storyTitle} className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-12 lg:items-center">
        <ParallaxImage className="aspect-[4/5] rounded-[32px] lg:col-span-5">
          <SiteImage slot="about/warehouse" sizes="(min-width: 1024px) 480px, 100vw" className="size-full rounded-[32px]" />
        </ParallaxImage>
        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading eyebrow={a.storyEyebrow} lines={[a.storyTitle]} />
          <FadeUp className="mt-8 space-y-5 text-lg leading-relaxed text-sn-ink/80">
            {a.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </FadeUp>
        </div>
      </section>

      {a.mission && (
        <section data-theme="dark" aria-label="Notre mission" className="sn-grain relative my-16 overflow-hidden bg-sn-navy-deep py-28 text-white">
          <span aria-hidden className="sn-glow pointer-events-none absolute -left-40 top-0 size-[50rem] opacity-60" />
          <div className="relative mx-auto max-w-5xl px-6">
            <p className="sn-eyebrow text-sn-mist">Notre mission</p>
            <p className="mt-6 font-[family-name:var(--sn-font-display)] text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">{a.mission}</p>
          </div>
        </section>
      )}

      <section aria-label="Du fabricant à votre cabinet" className="mx-auto max-w-5xl px-6 py-20">
        <SectionHeading align="center" eyebrow="Notre chaîne" lines={["Du fabricant", <span key="b" className="text-sn-blue">à votre cabinet.</span>]} />
        <div className="mt-16">
          <SupplyTimeline />
        </div>
      </section>

      <section aria-label="Nos valeurs" className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeading eyebrow="Nos engagements" lines={["Ce qui ne change pas."]} />
        <StaggerGrid className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {a.values.map((v) => (
            <div key={v.title} className="sn-card p-7">
              <span aria-hidden className="block size-3 rounded-full bg-sn-cyan shadow-[0_0_12px_var(--sn-cyan)]" />
              <h3 className="mt-6 font-[family-name:var(--sn-font-display)] text-2xl font-black">{v.title}</h3>
              <p className="mt-2 text-sn-ink/70">{v.text}</p>
            </div>
          ))}
        </StaggerGrid>
      </section>
      <div className="pb-20">
        <GroupBand />
      </div>
    </>
  );
}

import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle, Phone, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { healthia } from "@/config/brands/healthia";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Healthia | Produits dentaires professionnels" },
      {
        name: "description",
        content: "Healthia accompagne les praticiens et laboratoires avec des produits dentaires professionnels.",
      },
      { property: "og:title", content: "Healthia | Produits dentaires professionnels" },
      {
        property: "og:description",
        content: "Healthia accompagne les praticiens et laboratoires avec des produits dentaires professionnels.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <div className="bg-primary px-4 py-2 text-center text-xs font-medium text-primary-foreground sm:text-sm">
        Partenaire des professionnels dentaires en Algérie
      </div>
      <header className="sticky top-0 z-30 border-b border-border/70 bg-card/95 backdrop-blur-md">
        <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link to="/" aria-label="Healthia, accueil" className="inline-flex shrink-0 items-center">
            <img
              src={healthia.logo}
              alt={healthia.logoAlt}
              width={280}
              height={82}
              className="h-12 w-auto max-w-[190px] object-contain sm:max-w-[220px]"
            />
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm font-medium text-muted-foreground md:inline">
              EURL HEALTHIA · Draria, Alger
            </span>
            <Button asChild variant="outline" size="sm">
              <a href={`tel:${healthia.phone.replace(/\D/g, "")}`}>
                <Phone aria-hidden="true" />
                <span className="hidden sm:inline">Nous appeler</span>
                <span className="sm:hidden">Appeler</span>
              </a>
            </Button>
          </div>
        </div>
      </header>

      <main className="relative flex flex-1 items-center overflow-hidden bg-healthia-grid">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 md:grid-cols-[1.15fr_0.85fr] md:py-28">
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.12em] text-healthia-blue">
              L’exigence dentaire, au quotidien
            </p>
            <h1 className="font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl md:text-6xl">
              Des références fiables pour votre pratique.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              Une sélection de produits dentaires pour les praticiens, les cliniques et les laboratoires.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button asChild size="lg">
                <a href={`mailto:${healthia.email}`}>
                  Contacter Healthia <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
              <span className="text-sm text-muted-foreground">Draria, Alger</span>
            </div>
          </div>
          <div className="relative mx-auto flex w-full max-w-md items-center justify-center py-4">
            <div className="absolute inset-8 rounded-full bg-healthia-halo" aria-hidden="true" />
            <div className="relative flex aspect-square w-full items-center justify-center rounded-full border border-border/70 bg-card/80 p-10 shadow-healthia">
              <img
                src={healthia.logo}
                alt="Healthia"
                width={440}
                height={130}
                className="h-auto w-full max-w-[340px] object-contain"
              />
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-9 sm:px-8 md:flex-row md:items-center md:justify-between">
          <Link to="/" aria-label="Healthia, accueil" className="inline-flex w-fit items-center">
            <img
              src={healthia.logo}
              alt={healthia.logoAlt}
              width={240}
              height={70}
              className="h-10 w-auto max-w-[180px] object-contain"
            />
          </Link>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:gap-6">
            <a className="transition-colors hover:text-foreground" href={`tel:${healthia.phone.replace(/\D/g, "")}`}>
              {healthia.phone}
            </a>
            <a className="transition-colors hover:text-foreground" href={`mailto:${healthia.email}`}>
              {healthia.email}
            </a>
            <span>{healthia.address}</span>
          </div>
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} EURL HEALTHIA</p>
        </div>
      </footer>
      <HealthiaAssistant />
    </div>
  );
}

function HealthiaAssistant() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-28 right-5 z-50 flex flex-col items-end gap-3">
      {isOpen ? (
        <section
          aria-label="Assistant Healthia"
          className="w-[min(22rem,calc(100vw-2.5rem))] overflow-hidden rounded-lg border border-border bg-popover shadow-healthia"
        >
          <div className="flex items-center justify-between gap-3 border-b border-border bg-secondary px-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <img
                src={healthia.logo}
                alt={healthia.logoAlt}
                width={190}
                height={56}
                className="h-8 w-auto max-w-32 object-contain"
              />
              <span className="sr-only">Assistant Healthia</span>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Fermer l’assistant"
              onClick={() => setIsOpen(false)}
            >
              <X aria-hidden="true" />
            </Button>
          </div>
          <div className="space-y-4 p-4">
            <p className="text-sm leading-6 text-foreground">
              Bonjour, comment pouvons-nous vous aider dans votre pratique ?
            </p>
            <Button asChild variant="outline" className="w-full justify-between">
              <a href={`https://wa.me/${healthia.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">
                Écrire à notre équipe <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </section>
      ) : null}
      <Button
        type="button"
        size="icon"
        className="h-14 w-14 rounded-full shadow-lg"
        aria-label={isOpen ? "Fermer l’assistant Healthia" : "Ouvrir l’assistant Healthia"}
        title={isOpen ? "Fermer l’assistant" : "Assistant Healthia"}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <X aria-hidden="true" /> : <MessageCircle aria-hidden="true" />}
      </Button>
    </div>
  );
}

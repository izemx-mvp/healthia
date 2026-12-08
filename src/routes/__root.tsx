import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { NotFoundView } from "@/components/common/NotFoundView";
import { getBrandOrDefault } from "@/config/brands";

/** /ma is Sinnova's standalone site (src/routes/ma, src/sites/sinnova); everything else is Healthia. */
const isSinnovaPath = (pathname: string | undefined) => pathname?.split("/")[1] === "ma";

function RootNotFound() {
  // Outside a valid $country layout (unknown country, or a path with no prefix).
  return (
    <div className="min-h-screen bg-background">
      <NotFoundView standalone />
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="font-display text-sm font-semibold tracking-widest text-brand-secondary">
          ERREUR
        </p>
        <h1 className="mt-2 text-2xl font-bold text-primary">Cette page n'a pas pu se charger</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Un incident est survenu de notre côté. Vous pouvez réessayer ou revenir à l'accueil.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Réessayer
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-input bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
          >
            Retour à l'accueil
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: ({ matches }) => {
    const base = {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      ],
      links: [
        { rel: "stylesheet", href: appCss },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" as const },
      ],
    };
    // Sinnova sets its own fonts, favicon and defaults (src/routes/ma/route.tsx, snHead()).
    if (isSinnovaPath(matches.at(-1)?.pathname)) return base;
    // Brand of the requested URL (also for 404s under a valid prefix); Healthia otherwise.
    const country = (matches.at(-1)?.params as { country?: string } | undefined)?.country;
    const brand = getBrandOrDefault(country);
    return {
      // Defaults only. Each content route sets its own head() through pageHead() (src/lib/seo.ts).
      // Never add og:image or twitter:image here: every page without its own would inherit it.
      // The favicon is set here only, once, so pages never declare two icons.
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
        { title: brand.name },
        {
          name: "description",
          content: `Produits dentaires professionnels par ${brand.legalName}.`,
        },
        { name: "author", content: brand.legalName },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [
        { rel: "stylesheet", href: appCss },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap",
        },
        { rel: "icon", href: brand.favicon, type: "image/png" },
        { rel: "apple-touch-icon", href: brand.favicon },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: RootNotFound,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  // The brand is the first path segment; it is also set on <html> so that portals
  // (dialogs, drawers) rendered outside the layout wrapper get the brand tokens.
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const sinnova = isSinnovaPath(pathname);
  const brandId = getBrandOrDefault(pathname.split("/")[1]).id;

  return (
    <html
      lang="fr"
      {...(sinnova ? { "data-site": "sinnova" } : { "data-brand": brandId })}
    >
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}

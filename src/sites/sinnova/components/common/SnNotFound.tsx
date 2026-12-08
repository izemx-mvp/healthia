import { Link } from "@tanstack/react-router";

/** 404 of the Sinnova site: giant outlined "404" with the ribbon, search and links. */
export function SnNotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden px-6 py-32">
      <div className="mx-auto w-full max-w-5xl text-center">
        <p className="sn-eyebrow justify-center text-sn-navy">Erreur 404</p>
        <h1 className="mt-6">
          <span aria-hidden className="sn-display sn-outline block text-[clamp(7rem,30vw,20rem)] text-sn-navy">
            404
          </span>
          <span className="sn-title mt-4 block text-sn-ink">Cette page s'est égarée.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-sn-ink/75">
          Le lien est peut-être ancien, ou le produit a changé d'adresse. Reprenez depuis nos solutions ou le
          catalogue.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            to="/ma"
            className="inline-flex h-12 items-center rounded-full bg-sn-navy px-7 font-semibold text-white"
          >
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </section>
  );
}

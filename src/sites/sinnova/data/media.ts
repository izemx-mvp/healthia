/**
 * Image slots of the Sinnova site (files in /public/images/ma). A slot shows its file as soon
 * as it exists (detected automatically, see src/lib/images.ts); otherwise <SiteImage> renders
 * the SVG fallback. No faces.
 */

export type SnFallback = "ribbon" | "tooth" | "syringe" | "bottle" | "kit" | "bur" | "map" | "atelier";

export interface SnMediaSlot {
  src: string;
  alt: string;
  fallback: SnFallback;
  /** CSS object-position: keeps the subject in frame (and the empty side for text) when cropped. */
  position?: string;
  /** Portrait variant served below 768px through <picture>. */
  mobileSrc?: string;
}

const slot = (src: string, alt: string, fallback: SnFallback, extra: Partial<SnMediaSlot> = {}): SnMediaSlot => ({
  src: `/images/ma/${src}`,
  alt,
  fallback,
  ...extra,
});

export const snMedia = {
  hero: slot("hero.webp", "Dent en ruban de verre bleu sur fond bleu nuit", "ribbon", { mobileSrc: "/images/ma/hero-mobile.webp" }),
  og: slot("og.jpg", "Sinnova, produits dentaires professionnels au Maroc", "ribbon"),
  "solution/restauration-directe-anterieure": slot("solutions/restauration-anterieure.webp", "Restauration directe d'une dent antérieure en composite", "tooth"),
  "solution/restauration-directe-posterieure": slot("solutions/restauration-posterieure.webp", "Restauration directe d'une molaire en composite", "tooth"),
  "solution/collage-de-facettes": slot("solutions/facettes.webp", "Facettes en céramique prêtes au collage", "tooth"),
  "solution/scellement-couronnes-zircone": slot("solutions/couronnes-zircone.webp", "Couronnes en zircone prêtes au scellement", "tooth"),
  "solution/coiffage-pulpaire-fonds-de-cavite": slot("solutions/coiffage-pulpaire.webp", "Coiffage pulpaire et fond de cavité", "syringe"),
  "solution/reparation-intraorale": slot("solutions/reparation-intraorale.webp", "Réparation intraorale d'une céramique", "kit"),
  offer: slot("offre-lancement.webp", "Coffret Choice 2 et facettes en céramique", "kit", { position: "82% 50%" }),
  "brand/bisco": slot("brands/bisco.webp", "Gamme BISCO", "bottle"),
  "brand/tokuyama": slot("brands/tokuyama.webp", "Gamme Tokuyama Dental", "syringe"),
  "brand/komet": slot("brands/komet.webp", "Instruments Komet", "bur"),
  "academy/academy": slot("academy/academy.webp", "Postes de travaux pratiques prêts pour un atelier", "atelier"),
  "academy/casablanca": slot("academy/casablanca.webp", "Salle d'atelier à Casablanca", "atelier"),
  "academy/rabat": slot("academy/rabat.webp", "Salle d'atelier à Rabat", "atelier"),
  "quick-order": slot("commande-rapide.webp", "Commande rapide par référence sur un poste de cabinet", "kit"),
  "about/hero": slot("about/hero.webp", "Sinnova, distributeur dentaire au Maroc", "ribbon"),
  "about/warehouse": slot("about/warehouse.webp", "Rayonnages du stock de Casablanca", "kit"),
  "about/delivery": slot("about/delivery.webp", "Colis prêts pour la livraison partout au Maroc", "map"),
  "about/quality": slot("about/quality.webp", "Contrôle des lots et des dates de péremption", "bottle"),
  contact: slot("contact.webp", "Locaux de Sinnova à Casablanca", "map"),
  recruitment: slot("recrutement.webp", "Espace de travail de l'équipe Sinnova", "kit"),
} satisfies Record<string, SnMediaSlot>;

export type SnMediaKey = keyof typeof snMedia;

export function solutionMediaKey(slug: string): SnMediaKey | undefined {
  const key = `solution/${slug}`;
  return key in snMedia ? (key as SnMediaKey) : undefined;
}

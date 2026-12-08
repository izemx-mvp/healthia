/**
 * Every internal link of the Sinnova chrome (navbar, mega menu, footer, mobile menu).
 * Paths are plain strings so a test can check that each one resolves to an existing route.
 */

export interface NavLink {
  label: string;
  to: string;
  /** Optional search params (catalogue filters). */
  search?: Record<string, string>;
}

export const mainNav: NavLink[] = [
  { label: "Solutions", to: "/ma/solutions" },
  { label: "Catalogue", to: "/ma/catalogue" },
  { label: "Marques", to: "/ma/marques" },
  { label: "Academy", to: "/ma/academy" },
  { label: "Journal", to: "/ma/journal" },
  { label: "Commande rapide", to: "/ma/commande-rapide" },
];

/** Featured card of the Solutions mega panel. */
export const megaFeatured = {
  eyebrow: "Nouveau",
  title: "Collage de facettes avec Choice 2",
  text: "Le protocole complet, de l'essayage au collage, avec l'offre de lancement Choice™ 2.",
  to: "/ma/solutions/collage-de-facettes",
};

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Acheter",
    links: [
      { label: "Solutions cliniques", to: "/ma/solutions" },
      { label: "Catalogue", to: "/ma/catalogue" },
      { label: "Commande rapide", to: "/ma/commande-rapide" },
      { label: "Offre de lancement", to: "/ma/offre-de-lancement" },
      { label: "Panier", to: "/ma/panier" },
    ],
  },
  {
    title: "Marques",
    links: [
      { label: "BISCO", to: "/ma/marques/bisco" },
      { label: "Tokuyama Dental", to: "/ma/marques/tokuyama" },
      { label: "Komet", to: "/ma/marques/komet" },
      { label: "Toutes les marques", to: "/ma/marques" },
    ],
  },
  {
    title: "Sinnova",
    links: [
      { label: "À propos", to: "/ma/a-propos" },
      { label: "Services pro", to: "/ma/services" },
      { label: "Journal", to: "/ma/journal" },
      { label: "Academy", to: "/ma/academy" },
      { label: "Recrutement", to: "/ma/recrutement" },
      { label: "Contact", to: "/ma/contact" },
    ],
  },
  {
    title: "Mon espace",
    links: [
      { label: "Mon compte", to: "/ma/compte" },
      { label: "Connexion", to: "/ma/compte/connexion" },
      { label: "Créer un compte pro", to: "/ma/compte/inscription" },
      { label: "Favoris", to: "/ma/favoris" },
      { label: "Livraison et paiement", to: "/ma/livraison" },
      { label: "Questions fréquentes", to: "/ma/faq" },
    ],
  },
];

export const legalLinks: NavLink[] = [
  { label: "Mentions légales", to: "/ma/mentions-legales" },
  { label: "Confidentialité", to: "/ma/confidentialite" },
  { label: "CGV", to: "/ma/cgv" },
];

/** Popular searches shown in the empty search overlay. */
export const popularSearches = ["TheraCal LC", "All-Bond Universal", "PALFIQUE LX5", "Choice 2", "Komet 862", "Zircone"];

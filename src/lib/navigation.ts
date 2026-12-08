import type { CountryPath } from "./links";

export interface NavItem {
  label: string;
  to: CountryPath;
  mega?: "brands" | "uses";
}

export const mainNav: NavItem[] = [
  { label: "Accueil", to: "" },
  { label: "Boutique", to: "/boutique" },
  { label: "Marques", to: "/marques", mega: "brands" },
  { label: "Utilisations", to: "/boutique", mega: "uses" },
  { label: "Promotions", to: "/promotions" },
  { label: "À propos", to: "/a-propos" },
  { label: "Contact", to: "/contact" },
];

export const companyNav: { label: string; to: CountryPath }[] = [
  { label: "À propos", to: "/a-propos" },
  { label: "Événements", to: "/evenements" },
  { label: "Recrutement", to: "/recrutement" },
  { label: "Confidentialité", to: "/confidentialite" },
];

export const legalNav: { label: string; to: CountryPath }[] = [
  { label: "Conditions générales de vente", to: "/cgv" },
  { label: "Mentions légales", to: "/mentions-legales" },
  { label: "Confidentialité", to: "/confidentialite" },
];

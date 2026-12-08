import type { ManufacturerSlug } from "./catalog/types";

export interface Manufacturer {
  slug: ManufacturerSlug;
  name: string;
  shortName: string;
  country: string;
  city: string;
  specialty: string;
  tagline: string;
  story: string[];
  specialties: string[];
  keyProducts: string[];
}

export const manufacturers: Manufacturer[] = [
  {
    slug: "bisco",
    name: "BISCO",
    shortName: "BISCO",
    country: "États-Unis",
    city: "Schaumburg, Illinois",
    specialty: "Adhésion, collage et protection pulpaire",
    tagline: "La référence de l'adhésion dentaire depuis 1981.",
    story: [
      "Fondée en 1981 dans l'Illinois, BISCO s'est imposée comme un spécialiste de la chimie adhésive : systèmes de liaison, primaires pour céramiques et zircone, ciments résine.",
      "Sa gamme couvre toute la chaîne du collage, du mordançage à la protection pulpaire avec les matériaux à base de silicate de calcium TheraCal et TheraCem.",
    ],
    specialties: [
      "Adhésifs universels",
      "Primaires zircone, métal et céramique",
      "Ciments résine dual et auto-adhésifs",
      "Protection pulpaire au silicate de calcium",
    ],
    keyProducts: ["all-bond-universal", "theracal-lc", "theracem-ca", "choice-2-veneer-cement"],
  },
  {
    slug: "tokuyama",
    name: "Tokuyama Dental",
    shortName: "Tokuyama",
    country: "Japon",
    city: "Tokyo",
    specialty: "Composites esthétiques à charges sphériques",
    tagline: "La précision japonaise au service du composite.",
    story: [
      "Tokuyama Dental est issu du groupe chimique japonais Tokuyama Corporation, réputé pour sa maîtrise des charges inorganiques.",
      "Ses composites PALFIQUE reposent sur des charges sphériques supra-nanométriques qui offrent un polissage rapide, un brillant durable et un mimétisme naturel.",
    ],
    specialties: [
      "Composites universels et esthétiques",
      "Composites fluides injectables",
      "Systèmes de teintes simplifiés",
    ],
    keyProducts: ["palfique-lx5", "palfique-asteria", "palfique-universal-flow-medium"],
  },
  {
    slug: "komet",
    name: "Komet",
    shortName: "Komet",
    country: "Allemagne",
    city: "Lemgo",
    specialty: "Instruments rotatifs diamantés et carbure",
    tagline: "L'instrument rotatif de précision, fabriqué en Allemagne.",
    story: [
      "Komet (Gebr. Brasseler) fabrique depuis 1923 à Lemgo des instruments rotatifs pour le cabinet et le laboratoire.",
      "Fraises diamantées à granulométrie codée par couleur et fraises en carbure de tungstène : chaque forme est pensée pour une étape précise de la préparation.",
    ],
    specialties: [
      "Fraises diamantées FG",
      "Fraises en carbure de tungstène",
      "Préparation, finition et polissage",
    ],
    keyProducts: ["komet-856", "komet-8862", "komet-h1", "komet-h48l"],
  },
];

export function getManufacturer(slug: string): Manufacturer | undefined {
  return manufacturers.find((m) => m.slug === slug);
}

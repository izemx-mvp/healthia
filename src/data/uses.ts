import type { UseSlug } from "./catalog/types";

export type UseIcon = "link" | "anchor" | "layers" | "shield" | "brush" | "drill" | "sparkles";

export interface ClinicalUse {
  slug: UseSlug;
  name: string;
  short: string;
  icon: UseIcon;
  description: string;
}

export const clinicalUses: ClinicalUse[] = [
  {
    slug: "adhesifs",
    name: "Adhésifs & systèmes de liaison",
    short: "Adhésifs",
    icon: "link",
    description:
      "Adhésifs universels, systèmes dual-cure et résines de collage pour une liaison fiable à l'émail, à la dentine et aux matériaux de restauration.",
  },
  {
    slug: "ciments",
    name: "Ciments & scellement",
    short: "Ciments",
    icon: "anchor",
    description:
      "Ciments résine adhésifs et auto-adhésifs pour couronnes, bridges, inlays, onlays et tenons, en seringue automélangeuse.",
  },
  {
    slug: "primaires",
    name: "Primaires & traitement",
    short: "Primaires",
    icon: "layers",
    description:
      "Silanes et primaires pour zircone, métal et céramiques vitreuses, et nettoyants de surface pour un collage sans contamination.",
  },
  {
    slug: "protection-pulpaire",
    name: "Protection pulpaire & fonds de cavité",
    short: "Protection pulpaire",
    icon: "shield",
    description:
      "Matériaux à base de silicate de calcium pour le coiffage pulpaire et les fonds de cavité, libérant calcium et fluorure.",
  },
  {
    slug: "composites",
    name: "Reconstitution composite & réparation",
    short: "Composites",
    icon: "brush",
    description:
      "Composites universels, esthétiques et fluides, matériaux de reconstitution corono-radiculaire et kits de réparation intra-orale.",
  },
  {
    slug: "mordancage",
    name: "Mordançage & préparation cavitaire",
    short: "Mordançage",
    icon: "drill",
    description:
      "Gels de mordançage, nettoyants de cavité et instruments rotatifs pour une préparation précise et une surface prête au collage.",
  },
  {
    slug: "facettes",
    name: "Collage des facettes",
    short: "Facettes",
    icon: "sparkles",
    description:
      "Le protocole complet des facettes : pâtes d'essai, mordançage céramique, silanisation et ciment photopolymérisable stable en teinte.",
  },
];

export function getUse(slug: string): ClinicalUse | undefined {
  return clinicalUses.find((u) => u.slug === slug);
}

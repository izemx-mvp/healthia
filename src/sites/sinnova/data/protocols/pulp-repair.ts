import type { Solution } from "../solutions";

/** Pulp protection and intraoral repair. */
export const pulpRepairProtocols: Solution[] = [
  {
    slug: "coiffage-pulpaire-fonds-de-cavite",
    name: "Coiffage pulpaire & fonds de cavité",
    short: "Coiffage pulpaire",
    discipline: "pulpe",
    tagline: "Protéger la pulpe avec des matériaux à base de silicate de calcium.",
    intro:
      "Coiffages direct et indirect, fonds de cavité : désinfection de la cavité, matériau bioactif, puis base avant la restauration adhésive.",
    steps: [
      {
        id: "desinfection",
        title: "Désinfection",
        description: "Solution de nettoyage de la cavité, sans rinçage de la couche adhésive.",
        product: "cavity-cleanser",
      },
      {
        id: "coiffage",
        title: "Coiffage",
        description: "Silicate de calcium photopolymérisable, qui libère du calcium.",
        product: "theracal-lc",
        alternatives: ["theracal-lc-mini"],
      },
      {
        id: "base",
        title: "Base",
        description: "Base auto-polymérisable à libération de calcium, sous les restaurations.",
        product: "therabase-ca-mini",
        optional: true,
      },
      {
        id: "adhesion",
        title: "Adhésion & restauration",
        description: "Adhésif universel avant la restauration composite définitive.",
        product: "all-bond-universal",
      },
    ],
    related: ["restauration-directe-posterieure", "restauration-directe-anterieure"],
    motif: 5,
  },
  {
    slug: "reparation-intraorale",
    name: "Réparation intraorale",
    short: "Réparation intraorale",
    discipline: "prothese",
    tagline: "Réparer une céramique fracturée sans déposer la prothèse.",
    intro:
      "Fracture de céramique, de composite ou exposition métallique : un coffret qui couvre toutes les surfaces, et un composite fluide pour reconstruire.",
    steps: [
      {
        id: "preparation",
        title: "Préparation de la surface",
        description: "Fraise diamantée pour rafraîchir et rendre rugueuse la zone fracturée.",
        product: "komet-801",
        alternatives: ["komet-850"],
      },
      {
        id: "kit",
        title: "Traitement des surfaces",
        description: "Coffret de réparation : mordançage, primaires et adhésif selon le substrat exposé.",
        product: "intraoral-repair-kit",
        tip: "Identifiez le substrat (céramique, métal, zircone) : chacun a son primaire.",
      },
      {
        id: "reconstruction",
        title: "Reconstruction",
        description: "Composite fluide injectable pour combler la fracture.",
        product: "palfique-universal-flow-medium",
        alternatives: ["palfique-lx5"],
      },
      {
        id: "finition",
        title: "Finition",
        description: "Fraise de finition pour raccorder le composite à la céramique.",
        product: "komet-8862",
      },
    ],
    related: ["scellement-couronnes-zircone", "collage-de-facettes"],
    motif: 6,
  },
];

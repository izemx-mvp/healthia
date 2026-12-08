import type { Solution } from "../solutions";

/** Veneers and crowns/zirconia. */
export const aestheticProstheticProtocols: Solution[] = [
  {
    slug: "collage-de-facettes",
    name: "Collage de facettes",
    short: "Facettes",
    discipline: "esthetique",
    tagline: "Essayer, préparer, coller : la facette céramique sans surprise.",
    intro:
      "Le protocole complet de collage des facettes céramiques : essayage avec des pâtes hydrosolubles fidèles à la teinte finale, préparation de l'intrados, puis collage photopolymérisable Choice 2.",
    steps: [
      {
        id: "preparation",
        title: "Préparation périphérique",
        description: "Fraise diamantée congé pour une préparation peu invasive, limitée à l'émail.",
        product: "komet-856",
        alternatives: ["komet-8856"],
      },
      {
        id: "essayage",
        title: "Essayage",
        description: "Pâtes d'essai hydrosolubles, de la même teinte que les ciments Choice 2.",
        product: "choice-2-try-in-paste-kit",
        tip: "Validez la teinte avec le patient, en lumière du jour, avant de traiter l'intrados.",
      },
      {
        id: "intrados",
        title: "Mordançage de l'intrados",
        description: "Acide fluorhydrique pour les céramiques vitreuses.",
        product: "porcelain-etchant",
      },
      {
        id: "silane",
        title: "Silanisation",
        description: "Silane bicomposant, activé juste avant l'emploi.",
        product: "bis-silane",
        alternatives: ["porcelain-primer"],
      },
      {
        id: "dent",
        title: "Préparation de la dent",
        description: "Mordançage de l'émail puis adhésif universel.",
        product: "select-hv-etch",
      },
      {
        id: "adhesif",
        title: "Adhésion",
        description: "Adhésif universel, non photopolymérisé avant la mise en place de la facette.",
        product: "all-bond-universal",
      },
      {
        id: "collage",
        title: "Collage",
        description: "Ciment photopolymérisable à la teinte stable dans le temps.",
        product: "choice-2-veneer-cement",
        alternatives: ["choice-2-starter-kit"],
        tip: "Éliminez les excès au pinceau après une polymérisation flash de 2 à 3 secondes.",
      },
    ],
    related: ["restauration-directe-anterieure", "scellement-couronnes-zircone"],
    motif: 3,
  },
  {
    slug: "scellement-couronnes-zircone",
    name: "Scellement couronnes & zircone",
    short: "Couronnes & zircone",
    discipline: "prothese",
    tagline: "Un scellement adhésif fiable, même sur la zircone.",
    intro:
      "Couronnes, bridges et inlays en zircone ou en métal : nettoyage de l'intrados contaminé, primaire adapté, puis ciment auto-adhésif ou dual selon la rétention.",
    steps: [
      {
        id: "nettoyage",
        title: "Nettoyage de l'intrados",
        description: "Gel de nettoyage qui élimine la contamination salivaire après l'essayage.",
        product: "zirclean",
      },
      {
        id: "primaire",
        title: "Primaire",
        description: "Primaire pour zircone, alumine et métaux.",
        product: "z-prime-plus",
        alternatives: ["z-prime-plus-mini", "universal-primer"],
      },
      {
        id: "dent",
        title: "Nettoyage de la dent",
        description: "Solution désinfectante pour la préparation, avant le scellement.",
        product: "cavity-cleanser",
        optional: true,
      },
      {
        id: "scellement",
        title: "Scellement",
        description: "Ciment auto-adhésif à libération de calcium, sans étape d'adhésif.",
        product: "theracem-ca",
        alternatives: ["duo-link-universal", "theracem-ca-mini"],
        tip: "Rétention faible ou préparation courte : préférez le ciment dual Duo-Link Universal avec adhésif.",
      },
    ],
    related: ["collage-de-facettes", "reparation-intraorale"],
    motif: 4,
  },
];

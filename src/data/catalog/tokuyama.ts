import { defineProduct } from "./types";

const supraNano = "Charges sphériques supra-nanométriques (silice-zircone)";

export const tokuyamaProducts = [
  defineProduct({
    slug: "palfique-universal-flow-medium",
    name: "PALFIQUE Universal Flow Medium L-SYR",
    reference: "TKD-PUF-M-LSYR",
    brand: "tokuyama",
    uses: ["composites"],
    form: "syringe",
    shades: ["A1", "A2", "A3", "A3.5", "B1", "OPA2"],
    variants: [{ label: "Teinte", options: ["A1", "A2", "A3", "A3.5", "B1", "OPA2"] }],
    packaging: "Seringue 3 g + embouts",
    shortDescription:
      "Composite fluide universel à viscosité moyenne : s'étale sans couler, se polit comme un composite de restauration.",
    description:
      "PALFIQUE Universal Flow Medium est un composite fluide photopolymérisable de viscosité intermédiaire. Ses charges sphériques supra-nanométriques lui donnent une résistance à l'usure et un brillant comparables à ceux d'un composite de restauration, tout en restant injectable. La viscosité Medium tient en place sur les parois verticales et facilite les restaurations de classe V, les fonds de cavité et les petites restaurations antérieures et postérieures.",
    indications: [
      "Restaurations directes de classes I à V",
      "Fond de cavité et couche de recouvrement (liner)",
      "Réparation de composites et de céramiques",
      "Scellement de sillons élargis",
      "Blocage de contre-dépouilles",
    ],
    instructions: [
      "Préparer et traiter la cavité avec le système adhésif de votre choix.",
      "Injecter le composite directement depuis l'embout, en couches de 2 mm maximum.",
      "Photopolymériser chaque couche selon la puissance de la lampe (10 s à ≥ 800 mW/cm²).",
      "Finir et polir avec des instruments de finition et des polissoirs à composite.",
    ],
    specs: {
      Type: "Composite fluide photopolymérisable",
      Viscosité: "Moyenne (Medium)",
      Charges: supraNano,
      "Épaisseur par couche": "≤ 2 mm",
      Conditionnement: "Seringue 3 g (L-SYR)",
    },
    prices: { dz: 5900, ma: 380 },
    isNew: true,
    featured: 8,
    related: ["palfique-lx5", "palfique-asteria", "all-bond-universal"],
    boughtTogether: ["all-bond-universal", "select-hv-etch"],
  }),
  defineProduct({
    slug: "palfique-asteria",
    name: "PALFIQUE ASTERIA",
    reference: "TKD-AST",
    brand: "tokuyama",
    uses: ["composites"],
    form: "syringe",
    shades: ["A1B", "A2B", "A3B", "A3.5B", "B1B", "NE", "OcE"],
    variants: [{ label: "Teinte", options: ["A1B", "A2B", "A3B", "A3.5B", "B1B", "NE", "OcE"] }],
    packaging: "Seringue 4 g",
    shortDescription:
      "Composite esthétique à système de teintes simplifié : 5 teintes Body et 2 teintes Émail pour des stratifications naturelles.",
    description:
      "PALFIQUE ASTERIA simplifie la stratification esthétique. Cinq teintes Body couvrent la quasi-totalité des situations cliniques, complétées par deux teintes Émail (NE, OcE) pour reproduire la translucidité et l'opalescence. Les charges sphériques supra-nanométriques offrent un polissage rapide et un brillant durable, avec une consistance ferme et non collante qui se sculpte facilement.",
    indications: [
      "Restaurations antérieures esthétiques stratifiées",
      "Restaurations postérieures directes",
      "Facettes directes en composite",
      "Fermeture de diastèmes et corrections de forme",
    ],
    instructions: [
      "Appliquer le système adhésif selon les instructions du fabricant.",
      "Monter la teinte Body par incréments de 2 mm maximum, photopolymériser chaque incrément.",
      "Recouvrir d'une couche de teinte Émail (NE ou OcE) pour finaliser l'anatomie.",
      "Finir et polir jusqu'au brillant.",
    ],
    specs: {
      Type: "Composite universel esthétique photopolymérisable",
      Charges: supraNano,
      "Système de teintes": "5 Body + 2 Émail",
      "Épaisseur par couche": "≤ 2 mm",
      Conditionnement: "Seringue 4 g",
    },
    prices: { dz: 6900, ma: 445 },
    isNew: true,
    featured: 9,
    related: ["palfique-asteria-kit", "palfique-lx5", "palfique-universal-flow-medium"],
    boughtTogether: ["all-bond-universal", "select-hv-etch"],
  }),
  defineProduct({
    slug: "palfique-asteria-kit",
    name: "PALFIQUE ASTERIA Kit",
    reference: "TKD-AST-KIT",
    brand: "tokuyama",
    uses: ["composites"],
    form: "kit",
    shades: ["A1B", "A2B", "A3B", "A3.5B", "B1B", "NE", "OcE"],
    packaging: "Coffret 7 seringues de 4 g + teintier",
    shortDescription:
      "Le système ASTERIA complet : les 7 teintes en seringues de 4 g et un teintier pour choisir en un coup d'œil.",
    description:
      "Le coffret PALFIQUE ASTERIA réunit les cinq teintes Body et les deux teintes Émail du système, accompagnées d'un teintier de référence. C'est la façon la plus économique d'équiper un cabinet pour la stratification esthétique, avec un nombre de teintes réduit et une organisation claire.",
    indications: [
      "Équipement complet pour restaurations esthétiques antérieures et postérieures",
      "Stratification à deux couches Body / Émail",
    ],
    instructions: [
      "Choisir la teinte Body à l'aide du teintier, sur dent hydratée.",
      "Suivre le protocole de stratification décrit pour PALFIQUE ASTERIA.",
    ],
    specs: {
      Contenu: "7 seringues de 4 g (A1B, A2B, A3B, A3.5B, B1B, NE, OcE) + teintier",
      Charges: supraNano,
      Type: "Composite esthétique photopolymérisable",
    },
    prices: { dz: 42500, ma: 2740 },
    isNew: true,
    featured: 7,
    related: ["palfique-asteria", "palfique-lx5"],
    boughtTogether: ["all-bond-universal", "select-hv-etch"],
  }),
  defineProduct({
    slug: "palfique-lx5",
    name: "PALFIQUE LX5",
    reference: "TKD-LX5",
    brand: "tokuyama",
    uses: ["composites"],
    form: "syringe",
    shades: ["A1", "A2", "A3", "A3.5", "A4", "B1", "B2", "C2", "OA2", "OA3"],
    variants: [
      { label: "Teinte", options: ["A1", "A2", "A3", "A3.5", "A4", "B1", "B2", "C2", "OA2", "OA3"] },
    ],
    packaging: "Seringue 3,8 g",
    shortDescription:
      "Composite universel à charges sphériques supra-nano : brillant rapide, effet caméléon, adapté à toutes les classes.",
    description:
      "PALFIQUE LX5 est un composite universel photopolymérisable dont les charges sphériques supra-nanométriques uniformes permettent d'obtenir rapidement un poli miroir durable. Son effet caméléon intègre la restauration aux tissus environnants, tandis que sa consistance non collante facilite le modelage, en antérieur comme en postérieur.",
    indications: [
      "Restaurations directes antérieures et postérieures (classes I à V)",
      "Facettes directes en composite",
      "Réparation de céramiques et de composites",
      "Reconstitutions de moignons",
    ],
    instructions: [
      "Mordancer et appliquer l'adhésif selon le protocole choisi.",
      "Placer le composite par incréments de 2 mm maximum.",
      "Photopolymériser chaque incrément (10 s à ≥ 800 mW/cm²).",
      "Finir et polir : le brillant s'obtient en peu d'étapes.",
    ],
    specs: {
      Type: "Composite universel photopolymérisable",
      Charges: supraNano,
      "Épaisseur par couche": "≤ 2 mm",
      Teintes: "10 teintes VITA, dont 2 opaques",
      Conditionnement: "Seringue 3,8 g",
    },
    prices: { dz: 6200, ma: 400 },
    isNew: true,
    featured: 10,
    related: ["palfique-asteria", "palfique-universal-flow-medium", "all-bond-universal"],
    boughtTogether: ["all-bond-universal", "select-hv-etch"],
  }),
];

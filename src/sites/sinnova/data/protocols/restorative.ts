import type { Solution } from "../solutions";

/** Direct restorations (anterior, posterior). */
export const restorativeProtocols: Solution[] = [
  {
    slug: "restauration-directe-anterieure",
    name: "Restauration directe antérieure",
    short: "Antérieur direct",
    discipline: "esthetique",
    tagline: "Stratifier une incisive qui disparaît dans le sourire.",
    intro:
      "Classes III, IV et V, fermetures de diastèmes : un protocole en cinq temps, de la préparation biseautée au polissage, construit autour du composite PALFIQUE LX5 et de son effet caméléon.",
    steps: [
      {
        id: "preparation",
        title: "Préparation & biseau",
        description: "Fraise diamantée flamme pour le biseau amélaire, qui fond la transition composite-émail.",
        product: "komet-862",
        alternatives: ["komet-8862"],
        tip: "Un biseau long et irrégulier sur la face vestibulaire rend le joint invisible.",
      },
      {
        id: "mordancage",
        title: "Mordançage sélectif de l'émail",
        description: "Acide orthophosphorique 32 % à haute viscosité, déposé précisément sur l'émail.",
        product: "select-hv-etch",
        tip: "15 secondes sur l'émail, puis rinçage abondant : la dentine reste en auto-mordançage.",
      },
      {
        id: "adhesion",
        title: "Adhésion",
        description: "Adhésif universel compatible avec toutes les techniques de mordançage.",
        product: "all-bond-universal",
        alternatives: ["all-bond-3"],
      },
      {
        id: "stratification",
        title: "Stratification",
        description: "Composite à charges sphériques : teintes dentine et émail, polissage rapide et brillant durable.",
        product: "palfique-lx5",
        quantity: 2,
        alternatives: ["palfique-asteria"],
        tip: "Montez d'abord le mur palatin à l'aide d'une clé en silicone.",
      },
      {
        id: "fluide",
        title: "Couche fluide (option)",
        description: "Composite fluide injectable pour les petites cavités de classe V ou les retouches.",
        product: "palfique-universal-flow-medium",
        optional: true,
      },
      {
        id: "finition",
        title: "Finition",
        description: "Fraise de finition à grain fin pour l'anatomie et les états de surface.",
        product: "komet-8862",
        alternatives: ["komet-h48l"],
      },
    ],
    related: ["collage-de-facettes", "restauration-directe-posterieure"],
    motif: 1,
  },
  {
    slug: "restauration-directe-posterieure",
    name: "Restauration directe postérieure",
    short: "Postérieur direct",
    discipline: "restauratrice",
    tagline: "Des classes I et II étanches, rapides à mettre en forme.",
    intro:
      "De l'ouverture de la cavité à la mise en forme occlusale : un protocole efficace pour les restaurations postérieures en composite, avec une couche fluide d'adaptation en fond de boîte.",
    steps: [
      {
        id: "ouverture",
        title: "Ouverture & éviction",
        description: "Fraise diamantée boule pour l'accès, puis fraise carbure pour l'éviction de la dentine infectée.",
        product: "komet-801",
        alternatives: ["komet-h1"],
      },
      {
        id: "protection",
        title: "Protection de la dentine profonde",
        description: "Liner photopolymérisable à base de silicate de calcium sur les zones proches de la pulpe.",
        product: "theracal-lc",
        alternatives: ["theracal-lc-mini"],
        optional: true,
        tip: "Réservez-le aux cavités profondes : une couche fine de 1 mm suffit.",
      },
      {
        id: "mordancage",
        title: "Mordançage sélectif",
        description: "Acide orthophosphorique haute viscosité, qui reste en place sur les bords amélaires.",
        product: "select-hv-etch",
      },
      {
        id: "adhesion",
        title: "Adhésion",
        description: "Adhésif universel monocomposant, une seule couche frottée.",
        product: "all-bond-universal",
      },
      {
        id: "adaptation",
        title: "Couche d'adaptation",
        description: "Composite fluide injecté en fond de boîte proximale pour une adaptation parfaite.",
        product: "palfique-universal-flow-medium",
      },
      {
        id: "obturation",
        title: "Obturation",
        description: "Composite universel modelable, qui se fond dans la teinte de la dent.",
        product: "palfique-lx5",
        alternatives: ["palfique-asteria"],
      },
      {
        id: "finition",
        title: "Finition occlusale",
        description: "Fraise carbure de finition pour l'anatomie occlusale.",
        product: "komet-h48l",
        alternatives: ["komet-8862"],
      },
    ],
    related: ["restauration-directe-anterieure", "coiffage-pulpaire-fonds-de-cavite"],
    motif: 2,
  },
];

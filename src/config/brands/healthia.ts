import { wilayaLabels } from "@/data/wilayas";

import type { Brand } from "./types";

/** HEALTHIA — Algeria (/dz). Every company fact used by the site lives here. */
export const healthia: Brand = {
  id: "dz",
  name: "Healthia",
  legalName: "EURL HEALTHIA",
  logo: "/brands/healthia/logo.webp",
  logoWidth: 864,
  logoHeight: 270,
  logoMark: "/brands/healthia/logo-mark.png",
  favicon: "/brands/healthia/favicon.png",
  baseline: "Importateur officiel de produits dentaires",
  description:
    "Importateur et distributeur de produits dentaires BISCO, Tokuyama Dental et Komet, livrés dans les 69 wilayas.",
  currency: "DZD",
  locale: "fr-DZ",
  countryName: "Algérie",
  countryPhrase: "partout en Algérie",
  deliveryZones: wilayaLabels,
  deliveryZoneLabel: "Wilaya",
  deliveryText: "Livraison express 24–48h dans les 69 wilayas",
  deliveryDelay: "24–48h",
  deliveryShort: "au cabinet ou en Stop desk",
  coverage: { count: 69, unit: "wilayas", phrase: "dans les 69 wilayas" },
  deliveryOptions: [
    {
      id: "domicile",
      kind: "delivery",
      label: "À domicile / au cabinet",
      description: "Remise en main propre à l'adresse du cabinet ou de la clinique.",
      delay: "24–48h",
    },
    {
      id: "stop-desk",
      kind: "pickup",
      label: "Stop desk",
      description: "Retrait au point relais du transporteur le plus proche de chez vous.",
      delay: "24–48h",
    },
  ],
  paymentMethods: [
    {
      id: "cod",
      label: "Paiement à la livraison",
      description: "Réglez en espèces à la réception de votre colis.",
    },
    {
      id: "virement",
      label: "Virement bancaire",
      description: "Nos coordonnées bancaires vous sont transmises avec la confirmation.",
    },
  ],
  contact: {
    address: "149 Lotissement C, Draria, Alger 16050, Algérie",
    street: "149 Lotissement C",
    city: "Draria, Alger",
    postalCode: "16050",
    country: "Algérie",
    phone: "+213 542 69 35 56",
    whatsapp: "213542693556",
    email: "contact@healthia.dz",
    mapQuery: "149 Lotissement C, Draria, Alger, Algérie",
    hours: [
      { days: "Dimanche – Jeudi", time: "08h30 – 17h00" },
      { days: "Samedi", time: "09h00 – 13h00" },
    ],
  },
  socials: {
    facebook: "https://www.facebook.com/people/Healthia/61568132041294/",
    instagram: "https://www.instagram.com/healthia_algeria/",
    tiktok: "https://www.tiktok.com/@healthia.dz",
  },
  checkoutExtraFields: [
    { name: "commune", label: "Commune", placeholder: "Ex. Draria", required: true },
  ],
  siteUrl: "https://healthia.dz",
  copyright: "© {year} EURL HEALTHIA. Tous droits réservés.",
  home: {
    heroEyebrow: "Importateur officiel de produits dentaires",
    heroTitle: { lead: "L'excellence dentaire, ", highlight: "livrée partout en Algérie" },
    heroProofs: ["Produits certifiés", "+500 références en stock", "Livraison 24–48h"],
    promo: {
      badge: "Offre en cours",
      title: "Gamme Choice™ 2",
      description:
        "Le système complet pour le collage des facettes : ciment photopolymérisable stable en teinte, pâtes d'essai assorties et coffret de démarrage.",
    },
    storyDeliveryTitle: "Livraison 69 wilayas",
  },
  about: {
    title: "La rigueur d'un importateur spécialisé",
    description:
      "Healthia importe et distribue des produits dentaires de référence pour les cabinets, cliniques, laboratoires et étudiants, partout en Algérie.",
    storyEyebrow: "Notre histoire",
    storyTitle: "Rapprocher les praticiens des meilleurs fabricants",
    story: [
      "Healthia est née d'un constat simple : les praticiens veulent travailler avec des matériaux éprouvés, mais doivent pouvoir compter sur leur disponibilité, leur authenticité et des délais courts.",
      "Basée à Draria, Alger, l'entreprise importe en direct les gammes BISCO, Tokuyama Dental et Komet, les stocke localement et les livre partout en Algérie, avec un conseil technique à chaque étape.",
    ],
    values: [
      {
        icon: "shield",
        title: "Authenticité",
        text: "Des produits achetés directement aux fabricants, jamais sur des circuits parallèles. Chaque lot est traçable.",
      },
      {
        icon: "package",
        title: "Disponibilité",
        text: "Un stock permanent à Alger pour livrer vite, sans attendre une importation à chaque commande.",
      },
      {
        icon: "handshake",
        title: "Accompagnement",
        text: "Conseil technique, démonstrations et formations : nous aidons les praticiens à tirer le meilleur de chaque produit.",
      },
    ],
  },
};

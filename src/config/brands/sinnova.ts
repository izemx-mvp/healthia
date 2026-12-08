import type { Brand, BrandValue } from "./types";

/** Delivery cities of the Moroccan site (checkout, sign-up and contact forms). */
export const moroccoCities = [
  "Casablanca",
  "Rabat",
  "Salé",
  "Témara",
  "Kénitra",
  "Mohammedia",
  "El Jadida",
  "Settat",
  "Marrakech",
  "Agadir",
  "Essaouira",
  "Safi",
  "Fès",
  "Meknès",
  "Ifrane",
  "Tanger",
  "Tétouan",
  "Al Hoceïma",
  "Oujda",
  "Nador",
  "Béni Mellal",
  "Khouribga",
  "Ouarzazate",
  "Errachidia",
  "Laâyoune",
  "Dakhla",
  "Autre ville",
];

const values: BrandValue[] = [
  {
    icon: "target",
    title: "Précision",
    text: "Des matériaux aux résultats cliniques constants, et des commandes exactes livrées dans les délais annoncés.",
  },
  {
    icon: "shield",
    title: "Confiance",
    text: "Des produits authentiques importés en direct des fabricants, traçables lot par lot.",
  },
  {
    icon: "handshake",
    title: "Accompagnement",
    text: "Conseil technique, démonstrations et ateliers : nous aidons les praticiens à tirer le meilleur de chaque produit.",
  },
];

/** SINNOVA — Morocco (/ma). Sister company of Healthia; every company fact lives here. */
export const sinnova: Brand = {
  id: "ma",
  name: "Sinnova",
  legalName: "SINNOVA SARL",
  logo: "/brands/sinnova/logo.png",
  logoWidth: 968,
  logoHeight: 270,
  logoMark: "/brands/sinnova/symbol.png",
  favicon: "/brands/sinnova/favicon.png",
  baseline: "L'innovation dentaire au Maroc",
  description:
    "Importateur et distributeur de produits dentaires BISCO, Tokuyama Dental et Komet, livrés partout au Maroc. Membre du groupe Healthia.",
  currency: "MAD",
  locale: "fr-MA",
  countryName: "Maroc",
  countryPhrase: "partout au Maroc",
  deliveryZones: moroccoCities,
  deliveryZoneLabel: "Ville",
  deliveryText: "Livraison partout au Maroc en 24–72h",
  deliveryDelay: "24–72h",
  deliveryShort: "au cabinet ou en retrait à Casablanca",
  coverage: { count: 12, unit: "régions", phrase: "dans les 12 régions du Royaume" },
  deliveryOptions: [
    {
      id: "cabinet",
      kind: "delivery",
      label: "Livraison au cabinet",
      description:
        "Remise en main propre au cabinet, à la clinique ou au laboratoire, partout au Maroc.",
      delay: "24–72h",
    },
    {
      id: "retrait-casablanca",
      kind: "pickup",
      label: "Retrait à Casablanca",
      description: "Retirez votre commande dans nos locaux, aux heures d'ouverture.",
      delay: "Sous 24h",
    },
  ],
  paymentMethods: [
    {
      id: "cod",
      label: "Paiement à la livraison",
      description: "Réglez en espèces ou par chèque à la réception de votre colis.",
    },
    {
      id: "virement",
      label: "Virement bancaire",
      description: "Nos coordonnées bancaires vous sont transmises avec la confirmation.",
    },
  ],
  contact: {
    address: "Technopark, Route de Nouaceur, Casablanca 20153, Maroc",
    street: "Technopark, Route de Nouaceur",
    city: "Casablanca",
    postalCode: "20153",
    country: "Maroc",
    phone: "+212 522 87 46 10",
    whatsapp: "212661482735",
    email: "contact@sinnova.ma",
    mapQuery: "Technopark, Route de Nouaceur, Casablanca, Maroc",
    hours: [
      { days: "Lundi – Vendredi", time: "09h00 – 18h00" },
      { days: "Samedi", time: "09h00 – 13h00" },
    ],
  },
  socials: {
    instagram: "https://www.instagram.com/sinnova.ma/",
    facebook: "https://www.facebook.com/sinnova.ma",
    linkedin: "https://www.linkedin.com/company/sinnova-maroc/",
    tiktok: "https://www.tiktok.com/@sinnova.ma",
  },
  checkoutExtraFields: [
    {
      name: "ice",
      label: "ICE (facultatif)",
      placeholder: "Identifiant commun de l'entreprise, 15 chiffres",
      required: false,
      onSignup: true,
    },
  ],
  siteUrl: "https://sinnova.ma",
  copyright: "© {year} Sinnova — Groupe Healthia",
  chatDeliveryNote:
    "Comptez 24h pour Casablanca, Mohammedia et l'axe Rabat–Kénitra, 48 à 72h pour Marrakech, Agadir, Fès, Tanger, Oujda, Laâyoune, Dakhla et les autres villes. Les prix professionnels sont affichés en dirhams (MAD).",
  home: {
    heroEyebrow: "Nouveau au Maroc",
    heroTitle: { lead: "L'innovation dentaire, ", highlight: "livrée partout au Maroc" },
    heroProofs: ["Produits authentiques", "Stock à Casablanca", "Livraison 24–72h"],
    promo: {
      badge: "Lancement",
      title: "Offre de lancement",
      description:
        "Pour l'ouverture de Sinnova, toute la gamme Choice™ 2 pour le collage des facettes : ciment photopolymérisable stable en teinte, pâtes d'essai assorties et coffret de démarrage.",
    },
    storyDeliveryTitle: "Livraison partout au Maroc",
    intro: {
      eyebrow: "Sinnova en bref",
      title: "Sinn + innovation",
      text: "Notre nom réunit « sinn », la dent en arabe, et l'innovation. Une seule promesse : apporter aux praticiens marocains les matériaux dentaires de référence, avec la proximité d'une équipe installée à Casablanca.",
      values,
    },
  },
  about: {
    title: "L'innovation dentaire au service des praticiens marocains",
    description:
      "Sinnova importe et distribue au Maroc les produits dentaires BISCO, Tokuyama Dental et Komet, pour les cabinets, cliniques, laboratoires et étudiants.",
    storyEyebrow: "Notre lancement",
    storyTitle: "Une nouvelle adresse pour les matériaux de référence",
    story: [
      "Sinnova est la nouvelle société du groupe Healthia au Maroc. Elle s'appuie sur l'expérience acquise en Algérie (relations directes avec les fabricants, importation maîtrisée, traçabilité des lots) pour proposer aux praticiens marocains les mêmes marques de référence.",
      "Installée à Casablanca, l'équipe stocke localement les gammes BISCO, Tokuyama Dental et Komet et les livre partout au Maroc en 24 à 72 heures, avec un conseil technique à chaque étape.",
    ],
    mission:
      "Donner à chaque praticien marocain un accès simple et rapide à des matériaux dentaires authentiques, et l'accompagner dans leur utilisation.",
    values,
  },
  group: {
    parentId: "dz",
    eyebrow: "Membre du groupe Healthia",
    title: "L'expérience d'un groupe, la proximité d'une équipe locale",
    text: "Sinnova est la société sœur de Healthia, qui importe les mêmes marques en Algérie et livre les cabinets des 69 wilayas. Relations directes avec les fabricants, importation maîtrisée, suivi des lots : Sinnova met cette expérience au service des praticiens marocains.",
    linkLabel: "Découvrir Healthia en Algérie",
  },
};

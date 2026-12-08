export interface Job {
  id: string;
  title: string;
  city: string;
  contract: string;
  summary: string;
  missions: string[];
  profile: string[];
}

export const jobs: Job[] = [
  {
    id: "delegue-scientifique-casablanca",
    title: "Délégué(e) scientifique",
    city: "Casablanca",
    contract: "CDI — temps plein",
    summary:
      "Vous présentez les solutions BISCO, Tokuyama Dental et Komet aux praticiens et accompagnez les ateliers de la Sinnova Academy.",
    missions: [
      "Visiter les cabinets et cliniques de votre secteur",
      "Présenter les protocoles et réaliser des démonstrations",
      "Participer à l'organisation des ateliers Academy",
      "Remonter les besoins du terrain à l'équipe produit",
    ],
    profile: [
      "Formation en chirurgie dentaire, prothèse dentaire ou sciences de la santé",
      "Aisance relationnelle et goût du terrain",
      "Permis B, français courant ; l'arabe est un atout",
    ],
  },
  {
    id: "commercial-rabat",
    title: "Commercial(e) terrain",
    city: "Rabat",
    contract: "CDI — temps plein",
    summary: "Vous développez le portefeuille de cabinets et de laboratoires de la région Rabat-Salé-Kénitra.",
    missions: [
      "Prospecter et fidéliser les cabinets de la région",
      "Établir les devis et suivre les commandes jusqu'à la livraison",
      "Animer les offres en cours auprès de vos clients",
    ],
    profile: ["Première expérience de la vente B2B, idéalement dans la santé", "Rigueur et sens du service", "Permis B"],
  },
  {
    id: "logisticien-casablanca",
    title: "Préparateur(trice) de commandes",
    city: "Casablanca",
    contract: "CDI — temps plein",
    summary: "Vous garantissez la préparation rapide et exacte des commandes expédiées partout au Maroc.",
    missions: [
      "Réceptionner et contrôler les arrivages",
      "Préparer et emballer les commandes",
      "Tenir à jour les stocks et la traçabilité des lots",
    ],
    profile: ["Expérience en entrepôt appréciée", "Organisation et soin", "Respect des règles de stockage"],
  },
];

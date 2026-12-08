import type { BrandId } from "@/config/brands";

export interface JobOffer {
  id: string;
  brand: BrandId;
  title: string;
  contract: string;
  location: string;
  summary: string;
  missions: string[];
  profile: string[];
}

export const jobs: JobOffer[] = [
  {
    id: "delegue-medical-alger",
    brand: "dz",
    title: "Délégué(e) médical(e) dentaire",
    contract: "CDI",
    location: "Alger et wilayas du Centre",
    summary:
      "Vous présentez nos gammes aux chirurgiens-dentistes, cliniques et facultés, et accompagnez les praticiens dans l'utilisation des produits.",
    missions: [
      "Visiter les cabinets, cliniques et services hospitaliers de votre secteur",
      "Présenter les produits BISCO, Tokuyama et Komet et leurs protocoles",
      "Organiser des démonstrations et participer aux ateliers et congrès",
      "Remonter les besoins du terrain à l'équipe commerciale",
    ],
    profile: [
      "Formation en chirurgie dentaire, prothèse ou sciences de la santé",
      "Aisance relationnelle et goût du terrain",
      "Permis B, déplacements réguliers",
    ],
  },
  {
    id: "commercial-terrain-est",
    brand: "dz",
    title: "Commercial(e) terrain",
    contract: "CDI",
    location: "Constantine et wilayas de l'Est",
    summary:
      "Vous développez le portefeuille de cabinets et de laboratoires de votre région et assurez le suivi des commandes.",
    missions: [
      "Prospecter et fidéliser cabinets, cliniques et laboratoires",
      "Établir les devis et suivre les commandes jusqu'à la livraison",
      "Animer les comptes professionnels de votre secteur",
    ],
    profile: [
      "Expérience de la vente B2B, idéalement dans le secteur médical",
      "Rigueur, autonomie et sens du service",
      "Permis B",
    ],
  },
  {
    id: "magasinier-draria",
    brand: "dz",
    title: "Magasinier(ère)",
    contract: "CDI",
    location: "Draria, Alger",
    summary:
      "Vous garantissez la bonne tenue du stock et la préparation rapide et exacte des commandes expédiées dans les 69 wilayas.",
    missions: [
      "Réceptionner et contrôler les arrivages (lots, dates de péremption)",
      "Préparer et emballer les commandes",
      "Tenir les inventaires et la traçabilité des lots",
    ],
    profile: [
      "Première expérience en logistique ou magasinage",
      "Méthode, précision et fiabilité",
      "Maîtrise des outils informatiques de base",
    ],
  },
  {
    id: "delegue-medical-casablanca",
    brand: "ma",
    title: "Délégué(e) médical(e) dentaire",
    contract: "CDI",
    location: "Casablanca – Rabat",
    summary:
      "Vous faites connaître les gammes Sinnova auprès des chirurgiens-dentistes, cliniques et facultés, et accompagnez les praticiens dans l'utilisation des produits.",
    missions: [
      "Visiter les cabinets, cliniques et centres de soins de l'axe Casablanca – Rabat",
      "Présenter les produits BISCO, Tokuyama et Komet et leurs protocoles",
      "Animer des démonstrations et participer aux ateliers et congrès",
      "Remonter les besoins du terrain à l'équipe commerciale",
    ],
    profile: [
      "Formation en médecine dentaire, prothèse ou sciences de la santé",
      "Aisance relationnelle, goût du terrain et de la pédagogie",
      "Permis B, déplacements réguliers",
    ],
  },
  {
    id: "commercial-terrain-marrakech",
    brand: "ma",
    title: "Commercial(e) terrain",
    contract: "CDI",
    location: "Marrakech – Agadir",
    summary:
      "Vous ouvrez et développez le portefeuille de cabinets et de laboratoires du Sud et assurez le suivi des commandes jusqu'à la livraison.",
    missions: [
      "Prospecter et fidéliser cabinets, cliniques et laboratoires de votre secteur",
      "Établir les devis et suivre les commandes",
      "Ouvrir et animer les comptes professionnels",
    ],
    profile: [
      "Expérience de la vente B2B, idéalement dans le secteur médical ou dentaire",
      "Autonomie, rigueur et sens du service",
      "Permis B",
    ],
  },
  {
    id: "assistant-adv-casablanca",
    brand: "ma",
    title: "Assistant(e) ADV (administration des ventes)",
    contract: "CDI",
    location: "Casablanca",
    summary:
      "Vous êtes le premier contact des praticiens après la commande : confirmation, facturation, suivi des livraisons dans tout le Maroc.",
    missions: [
      "Confirmer les commandes par téléphone et WhatsApp",
      "Établir les factures et suivre les règlements",
      "Coordonner les expéditions avec les transporteurs et informer les clients",
    ],
    profile: [
      "Bac +2 en commerce, gestion ou assistanat",
      "Très bon relationnel au téléphone, en français et en arabe",
      "Maîtrise des outils bureautiques",
    ],
  },
];

export function getJobs(brandId: BrandId): JobOffer[] {
  return jobs.filter((j) => j.brand === brandId);
}

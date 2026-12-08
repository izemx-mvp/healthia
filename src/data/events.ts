import type { BrandId } from "@/config/brands";

export type EventType = "Atelier" | "Congrès" | "Formation";

export interface DentalEvent {
  id: string;
  brand: BrandId;
  title: string;
  type: EventType;
  date: string;
  endDate?: string;
  time: string;
  city: string;
  venue: string;
  summary: string;
  program: string[];
  seats?: number;
}

export const events: DentalEvent[] = [
  {
    id: "atelier-facettes-choice2-2027",
    brand: "dz",
    title: "Atelier pratique : le collage des facettes, étape par étape",
    type: "Atelier",
    date: "2027-01-23",
    time: "09h00 – 16h00",
    city: "Alger",
    venue: "Showroom Healthia, Draria",
    summary:
      "Une journée sur modèles pour maîtriser le protocole complet : essai, mordançage céramique, silanisation, collage et finitions avec le système Choice 2.",
    program: [
      "Choix de la teinte et pâtes d'essai",
      "Préparation de l'intrados : Porcelain Etchant, Porcelain Primer",
      "Collage et élimination des excès",
      "Finitions et polissage",
    ],
    seats: 12,
  },
  {
    id: "stand-congres-oran-2027",
    brand: "dz",
    title: "Healthia au congrès d'odontologie de l'Ouest",
    type: "Congrès",
    date: "2027-02-18",
    endDate: "2027-02-20",
    time: "09h00 – 18h00",
    city: "Oran",
    venue: "Centre des conventions d'Oran",
    summary:
      "Retrouvez l'équipe Healthia sur son stand : démonstrations des composites PALFIQUE et des matériaux TheraCal, conseils techniques et conditions congrès.",
    program: [
      "Démonstrations PALFIQUE ASTERIA et LX5",
      "Coiffage pulpaire au silicate de calcium",
      "Conseils sur le choix des fraises Komet",
    ],
  },
  {
    id: "formation-adhesion-constantine-2027",
    brand: "dz",
    title: "Formation : adhésion et collage des restaurations indirectes",
    type: "Formation",
    date: "2027-03-13",
    time: "14h00 – 18h00",
    city: "Constantine",
    venue: "Salle de conférence, centre-ville",
    summary:
      "Une demi-journée pour revoir les fondamentaux de l'adhésion : choix du protocole de mordançage, traitement de la zircone et des céramiques, ciments dual et auto-adhésifs.",
    program: [
      "Adhésifs universels : techniques et pièges",
      "Zircone : sablage, nettoyage, primaire",
      "Ciments résine : quand choisir l'auto-adhésif",
    ],
    seats: 30,
  },
  {
    id: "atelier-facettes-casablanca-2027",
    brand: "ma",
    title: "Atelier de lancement : le collage des facettes avec Choice 2",
    type: "Atelier",
    date: "2027-01-30",
    time: "09h00 – 16h00",
    city: "Casablanca",
    venue: "Showroom Sinnova, Technopark",
    summary:
      "Une journée sur modèles pour découvrir le protocole complet de collage des facettes, de l'essai à la finition, avec les conditions de lancement Sinnova.",
    program: [
      "Choix de la teinte et pâtes d'essai Choice 2",
      "Préparation de l'intrados : Porcelain Etchant, Porcelain Primer",
      "Collage, photopolymérisation et élimination des excès",
      "Finitions et polissage",
    ],
    seats: 14,
  },
  {
    id: "atelier-adhesion-rabat-2027",
    brand: "ma",
    title: "Atelier pratique : adhésion, zircone et ciments résine",
    type: "Atelier",
    date: "2027-02-27",
    time: "14h00 – 18h30",
    city: "Rabat",
    venue: "Salle de formation, quartier Agdal",
    summary:
      "Une demi-journée de travaux pratiques pour maîtriser l'adhésion universelle et le collage des restaurations en zircone et en céramique.",
    program: [
      "Adhésifs universels : mordançage sélectif ou total",
      "Zircone : sablage, nettoyage ZirClean, primaire Z-Prime Plus",
      "Ciments dual et auto-adhésifs : Duo-Link Universal, TheraCem",
    ],
    seats: 20,
  },
];

export function getEvents(brandId: BrandId): DentalEvent[] {
  return events.filter((e) => e.brand === brandId).sort((a, b) => a.date.localeCompare(b.date));
}

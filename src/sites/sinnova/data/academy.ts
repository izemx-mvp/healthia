/**
 * Sinnova Academy: hands-on workshops in Casablanca and Rabat. Speakers are announced with
 * the detailed programme sent on registration (no names published before confirmation).
 */

export type AcademyCity = "Casablanca" | "Rabat";

export interface Workshop {
  id: string;
  title: string;
  city: AcademyCity;
  /** ISO date. */
  date: string;
  time: string;
  format: string;
  seats: number;
  summary: string;
  programme: string[];
  /** Solutions the workshop practises. */
  solution?: string;
}

export const workshops: Workshop[] = [
  {
    id: "facettes-choice-2-casablanca",
    title: "Collage de facettes : de l'essayage au collage",
    city: "Casablanca",
    date: "2027-02-13",
    time: "09h00 – 17h00",
    format: "Journée théorique et travaux pratiques",
    seats: 12,
    summary:
      "Choisir la teinte avec les pâtes d'essai, traiter l'intrados céramique et coller avec Choice 2 : le protocole complet, sur modèles.",
    programme: [
      "Indications et préparations peu invasives",
      "Essayage et validation de la teinte",
      "Mordançage, silanisation et adhésion",
      "Collage photopolymérisable et gestion des excès",
    ],
    solution: "collage-de-facettes",
  },
  {
    id: "stratification-anterieure-rabat",
    title: "Stratification antérieure en composite",
    city: "Rabat",
    date: "2027-03-06",
    time: "09h00 – 17h00",
    format: "Journée théorique et travaux pratiques",
    seats: 12,
    summary:
      "Clé palatine, choix des teintes et polissage : réaliser des classes IV naturelles avec PALFIQUE LX5.",
    programme: [
      "Analyse de la teinte et choix des masses",
      "Clé en silicone et mur palatin",
      "Stratification dentine et émail",
      "Finition et polissage",
    ],
    solution: "restauration-directe-anterieure",
  },
  {
    id: "pulpe-casablanca",
    title: "Protection pulpaire : les silicates de calcium au quotidien",
    city: "Casablanca",
    date: "2027-04-17",
    time: "14h00 – 18h00",
    format: "Demi-journée théorique et démonstrations",
    seats: 20,
    summary:
      "Quand coiffer, comment protéger la dentine profonde, et comment enchaîner avec la restauration adhésive.",
    programme: [
      "Diagnostic et indications du coiffage",
      "Liners et bases à libération de calcium",
      "Restauration adhésive sur matériau bioactif",
    ],
    solution: "coiffage-pulpaire-fonds-de-cavite",
  },
  {
    id: "zircone-rabat",
    title: "Sceller la zircone en toute confiance",
    city: "Rabat",
    date: "2027-05-15",
    time: "14h00 – 18h00",
    format: "Demi-journée théorique et démonstrations",
    seats: 20,
    summary:
      "Nettoyage après essayage, primaires et choix du ciment selon la rétention : un protocole simple et reproductible.",
    programme: ["Contamination de l'intrados et nettoyage", "Primaires pour zircone et métaux", "Ciments auto-adhésifs et duals"],
    solution: "scellement-couronnes-zircone",
  },
];

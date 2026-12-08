import { sinnova } from "@/config/brands/sinnova";

/**
 * Static answers of the Sinnova assistant (no AI, no data sent). Each answer has quick-reply
 * chips and keywords: free text typed by the visitor is matched locally against them.
 */
export interface QuickReply {
  id: string;
  label: string;
  answer: string;
  link?: { label: string; to: string };
  /** Lower-case keywords without accents, matched against the visitor's message. */
  keywords: string[];
}

const c = sinnova.contact;
const hours = c.hours.map((h) => `${h.days.toLowerCase()} de ${h.time}`).join(", ");

export const quickReplies: QuickReply[] = [
  {
    id: "livraison",
    label: "Délais de livraison",
    answer: `Nous livrons votre cabinet partout au Maroc en ${sinnova.deliveryDelay} ouvrées : 24h pour Casablanca, Mohammedia et l'axe Rabat–Kénitra, 48 à 72h pour les autres villes. Le retrait à notre dépôt de Casablanca est aussi possible.`,
    link: { label: "Livraison et paiement", to: "/ma/livraison" },
    keywords: ["livraison", "livrer", "delai", "delais", "expedition", "colis", "recevoir", "retrait", "casablanca", "ville", "quand"],
  },
  {
    id: "paiement",
    label: "Modes de paiement",
    answer: "Vous réglez à la livraison (espèces ou chèque) ou par virement bancaire. Une facture avec votre ICE accompagne chaque commande.",
    link: { label: "En savoir plus", to: "/ma/livraison" },
    keywords: ["paiement", "payer", "virement", "cheque", "especes", "facture", "ice", "prix", "tarif"],
  },
  {
    id: "protocole",
    label: "Acheter par protocole",
    answer:
      "Chaque solution clinique liste les produits étape par étape (facettes, zircone, restaurations, coiffage pulpaire…), avec des alternatives. Un clic ajoute tout le protocole au panier.",
    link: { label: "Voir les solutions", to: "/ma/solutions" },
    keywords: ["protocole", "solution", "facette", "zircone", "couronne", "restauration", "coiffage", "collage", "etape"],
  },
  {
    id: "commande-rapide",
    label: "Commander par référence",
    answer: "Avec la Commande rapide, saisissez vos références avec autocomplétion, collez une liste depuis Excel (référence;quantité) ou recommandez vos produits habituels.",
    link: { label: "Commande rapide", to: "/ma/commande-rapide" },
    keywords: ["reference", "references", "rapide", "excel", "liste", "recommander", "commander", "commande"],
  },
  {
    id: "compte",
    label: "Compte professionnel",
    answer: "Le compte pro est réservé aux praticiens, cliniques, laboratoires et étudiants. Il garde vos coordonnées, l'historique de vos commandes et vos favoris. L'inscription prend une minute.",
    link: { label: "Créer mon compte pro", to: "/ma/compte/inscription" },
    keywords: ["compte", "inscription", "inscrire", "connexion", "pro", "professionnel", "mot de passe"],
  },
  {
    id: "devis",
    label: "Demander un devis",
    answer: "Ouverture de cabinet, clinique avec plusieurs fauteuils, laboratoire : décrivez votre besoin et un conseiller vous prépare une proposition.",
    link: { label: "Demander un devis", to: "/ma/services" },
    keywords: ["devis", "clinique", "laboratoire", "volume", "quantite", "ouverture", "grossiste", "remise"],
  },
  {
    id: "academy",
    label: "Formations",
    answer: "La Sinnova Academy organise des ateliers pratiques en petits groupes à Casablanca et à Rabat : collage de facettes, stratification, protection pulpaire, zircone.",
    link: { label: "Voir les ateliers", to: "/ma/academy" },
    keywords: ["formation", "atelier", "academy", "cours", "apprendre", "workshop"],
  },
  {
    id: "conseiller",
    label: "Parler à un conseiller",
    answer: `Notre équipe vous répond ${hours}, par téléphone au ${c.phone} ou sur WhatsApp.`,
    link: { label: "Nous contacter", to: "/ma/contact" },
    keywords: ["conseiller", "humain", "appeler", "telephone", "contact", "whatsapp", "horaire", "ouvert", "adresse"],
  },
];

/** Shown when nothing matches the visitor's message. */
export const fallbackReply: Omit<QuickReply, "keywords"> = {
  id: "fallback",
  label: "",
  answer:
    "Je n'ai pas de réponse automatique à cette question. Un conseiller vous répond sur WhatsApp aux heures d'ouverture, et nos questions fréquentes couvrent la plupart des cas.",
  link: { label: "Questions fréquentes", to: "/ma/faq" },
};

const normalize = (t: string) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s]/g, " ");

/** Best answer for a free-text message (most keyword hits), or the fallback. */
export function matchReply(text: string): Omit<QuickReply, "keywords"> {
  const words = ` ${normalize(text)} `;
  let best: QuickReply | undefined;
  let bestScore = 0;
  for (const r of quickReplies) {
    const score = r.keywords.reduce((n, k) => (words.includes(` ${k}`) ? n + 1 : n), 0);
    if (score > bestScore) {
      best = r;
      bestScore = score;
    }
  }
  return best ?? fallbackReply;
}

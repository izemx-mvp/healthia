import type { Brand } from "@/config/brands";
import { manufacturers } from "@/data/manufacturers";
import type { CountryPath } from "@/lib/links";
import { whatsappUrl } from "@/lib/whatsapp";

export type ChatAction =
  | { kind: "link"; label: string; to: CountryPath }
  | { kind: "external"; label: string; href: string };

export interface ChatAnswer {
  id: string;
  question: string;
  text: string;
  actions: ChatAction[];
}

/** Static, pre-written answers built from the brand config (adapts to each country). */
export function buildChatScript(brand: Brand) {
  // "Livraison au cabinet" → "au cabinet": the sentence already starts with "Livraison".
  // Only the first letter is lowered so place names keep their capital (Casablanca).
  const lowerFirst = (t: string) => t.charAt(0).toLowerCase() + t.slice(1);
  const delivery = brand.deliveryOptions
    .map((o) => lowerFirst(o.label).replace(/^livraison /, ""))
    .join(" ou ");
  // "Paiement à la livraison" → "à la livraison": the sentence already says "paiement".
  const payment = brand.paymentMethods
    .map((p) => lowerFirst(p.label).replace(/^paiement /, ""))
    .join(" ou ");

  const greeting = `Bonjour et bienvenue chez ${brand.name}. Je peux vous renseigner rapidement sur la livraison, l'espace pro ou nos marques. Que souhaitez-vous savoir ?`;

  const answers: ChatAnswer[] = [
    {
      id: "livraison",
      question: "Livraison & délais",
      text: [
        `${brand.deliveryText}. Livraison ${delivery}, au choix ; paiement ${payment}.`,
        brand.chatDeliveryNote,
        "Votre commande est confirmée par téléphone avant l'expédition.",
      ]
        .filter(Boolean)
        .join(" "),
      actions: [{ kind: "link", label: "Voir la boutique", to: "/boutique" }],
    },
    {
      id: "compte",
      question: "Créer un compte pro",
      text: "L'espace pro est réservé aux chirurgiens-dentistes, cliniques, laboratoires et étudiants. Il affiche les prix professionnels, l'historique de vos commandes et la commande rapide. L'inscription prend une minute.",
      actions: [{ kind: "link", label: "Créer mon compte pro", to: "/compte/inscription" }],
    },
    {
      id: "marques",
      question: "Nos marques",
      text: `Nous sommes importateur de ${manufacturers
        .map((m) => m.name)
        .join(", ")
        .replace(/, ([^,]*)$/, " et $1")}. Choisissez une marque pour découvrir sa gamme.`,
      actions: manufacturers.map((m) => ({
        kind: "link" as const,
        label: m.name,
        to: `/marques/${m.slug}` as CountryPath,
      })),
    },
    {
      id: "conseiller",
      question: "Parler à un conseiller",
      text: `Un conseiller ${brand.name} vous répond sur WhatsApp aux heures d'ouverture (${brand.contact.hours[0]?.days.toLowerCase()}, ${brand.contact.hours[0]?.time}).`,
      actions: [
        {
          kind: "external",
          label: "Ouvrir WhatsApp",
          href: whatsappUrl(
            brand,
            `Bonjour ${brand.name}, je souhaiterais parler à un conseiller.`,
          ),
        },
      ],
    },
  ];

  return { greeting, answers };
}

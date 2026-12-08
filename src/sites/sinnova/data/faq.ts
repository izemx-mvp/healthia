export interface FaqItem {
  q: string;
  a: string;
}

export const faq: FaqItem[] = [
  {
    q: "Qui peut commander sur Sinnova ?",
    a: "Les chirurgiens-dentistes, cabinets, cliniques et laboratoires installés au Maroc. Les prix affichés sont nos prix professionnels ; un compte pro vous permet en plus de retrouver vos commandes et de recommander vos produits habituels en un clic.",
  },
  {
    q: "Quels sont les délais de livraison ?",
    a: "Nous livrons votre cabinet partout au Maroc en 24 à 72h ouvrées selon la ville. Le retrait au dépôt de Casablanca est aussi possible.",
  },
  {
    q: "Comment puis-je payer ?",
    a: "À la livraison, ou par virement bancaire. Une facture avec votre ICE est jointe à chaque commande.",
  },
  {
    q: "Les produits sont-ils authentiques et traçables ?",
    a: "Oui. Sinnova importe directement les produits BISCO, Tokuyama Dental et Komet : chaque lot est identifié et traçable jusqu'à votre cabinet.",
  },
  {
    q: "Puis-je commander tout un protocole en une fois ?",
    a: "Oui : chaque page Solution liste les produits de chaque étape, avec des alternatives. Un clic ajoute tout le protocole au panier, et vous ajustez les quantités ensuite.",
  },
  {
    q: "Je connais mes références, comment aller plus vite ?",
    a: "Utilisez la Commande rapide : saisissez vos références avec autocomplétion, collez une liste depuis Excel au format référence;quantité, ou recommandez vos produits habituels.",
  },
];

/** Full FAQ page (/ma/faq), grouped by theme. The home page keeps the six questions above. */
export const faqCategories: { id: string; title: string; items: FaqItem[] }[] = [
  {
    id: "commande",
    title: "Commande et compte pro",
    items: [
      faq[0]!,
      {
        q: "Comment créer un compte professionnel ?",
        a: "Depuis « Créer un compte pro », renseignez vos coordonnées, votre cabinet, votre spécialité, votre ville et votre numéro d'inscription à l'Ordre. L'ICE est facultatif et sert à l'établissement des factures.",
      },
      faq[4]!,
      faq[5]!,
      {
        q: "Puis-je modifier une commande après l'avoir envoyée ?",
        a: "Contactez-nous rapidement par WhatsApp ou par téléphone en indiquant votre numéro de commande : tant que le colis n'est pas expédié, nous pouvons ajuster les produits ou les quantités.",
      },
    ],
  },
  {
    id: "livraison",
    title: "Livraison et retrait",
    items: [
      faq[1]!,
      {
        q: "Puis-je retirer ma commande à Casablanca ?",
        a: "Oui, le retrait dans nos locaux du Technopark est possible aux heures d'ouverture. Nous vous prévenons dès que votre commande est prête.",
      },
      {
        q: "Comment savoir quand mon colis arrive ?",
        a: "Vous recevez une confirmation à l'expédition, et le livreur vous contacte avant son passage au cabinet.",
      },
    ],
  },
  {
    id: "paiement",
    title: "Paiement et facturation",
    items: [
      faq[2]!,
      {
        q: "Puis-je obtenir une facture au nom de ma société ?",
        a: "Oui. Renseignez la raison sociale et l'ICE lors de la commande ou dans votre compte : ils figurent sur la facture.",
      },
    ],
  },
  {
    id: "produits",
    title: "Produits et conseil",
    items: [
      faq[3]!,
      {
        q: "Comment choisir entre deux produits proches ?",
        a: "Chaque fiche produit détaille les indications et le mode d'emploi, et les pages Solutions indiquent les alternatives possibles à chaque étape. Pour un cas précis, notre équipe vous conseille par WhatsApp ou par téléphone.",
      },
      {
        q: "Où trouver les fiches techniques et de sécurité ?",
        a: "Dans l'onglet « Documents » de chaque fiche produit. Si un document vous manque, demandez-le-nous : nous vous l'envoyons.",
      },
      {
        q: "Proposez-vous des formations ?",
        a: "Oui, la Sinnova Academy organise des ateliers pratiques en petits groupes à Casablanca et à Rabat. Les dates et les thèmes sont sur la page Academy.",
      },
    ],
  },
];

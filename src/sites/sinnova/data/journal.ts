/**
 * "Le Journal Sinnova": clinical guides written for practitioners. General, manufacturer-
 * consistent guidance only (no invented studies or figures); every article ends with a
 * reminder to follow the manufacturer's instructions for use.
 */

export type JournalCategory = "Adhésion" | "Esthétique" | "Prothèse" | "Protection pulpaire" | "Instruments";

export interface JournalSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
  tip?: string;
}

export interface JournalArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: JournalCategory;
  /** ISO date. */
  date: string;
  readMinutes: number;
  /** Sinnova image slot used as the article cover. */
  cover: "solution/restauration-directe-anterieure" | "solution/restauration-directe-posterieure" | "solution/collage-de-facettes" | "solution/scellement-couronnes-zircone" | "solution/coiffage-pulpaire-fonds-de-cavite" | "solution/reparation-intraorale" | "brand/komet" | "brand/tokuyama" | "brand/bisco";
  intro: string;
  sections: JournalSection[];
  products: string[];
  solution?: string;
}

export const journal: JournalArticle[] = [
  {
    slug: "adhesif-universel-quel-mode-de-mordancage",
    title: "Adhésif universel : mordançage total, sélectif ou auto-mordançant ?",
    excerpt: "Un même flacon, trois stratégies. Comment choisir selon le substrat, la situation clinique et le temps disponible.",
    category: "Adhésion",
    date: "2026-11-24",
    readMinutes: 6,
    cover: "brand/bisco",
    intro:
      "Les adhésifs dits universels, comme All-Bond Universal, peuvent être utilisés avec trois stratégies de mordançage. Le bon choix dépend surtout du tissu à coller : émail, dentine, ou les deux.",
    sections: [
      {
        heading: "Mordançage total (etch-and-rinse)",
        paragraphs: [
          "L'émail et la dentine sont mordancés à l'acide phosphorique, rincés puis séchés sans dessécher la dentine. C'est la stratégie de choix quand la cavité comporte beaucoup d'émail, en particulier non préparé.",
        ],
        list: ["Mordançage de l'émail : environ 15 secondes", "Rinçage abondant, séchage léger de la dentine", "Application de l'adhésif en frottant, évaporation, photopolymérisation"],
      },
      {
        heading: "Mordançage sélectif de l'émail",
        paragraphs: [
          "Seul l'émail est mordancé ; la dentine reçoit directement l'adhésif. On profite du meilleur collage sur l'émail tout en limitant le risque de sensibilités post-opératoires sur la dentine.",
          "C'est aujourd'hui la stratégie la plus utilisée pour les restaurations directes au composite.",
        ],
        tip: "Un gel de mordançage visqueux comme Select HV Etch reste là où on le dépose : il facilite le mordançage sélectif des bords d'émail.",
      },
      {
        heading: "Auto-mordançage (self-etch)",
        paragraphs: [
          "L'adhésif est appliqué sans mordançage préalable. Plus rapide et moins sensible à la technique, il convient aux cavités essentiellement dentinaires et aux situations où le contrôle de l'humidité est difficile.",
        ],
      },
      {
        heading: "En pratique",
        paragraphs: ["Gardez un seul adhésif au cabinet et adaptez la stratégie à chaque cas plutôt que de multiplier les systèmes."],
        list: ["Beaucoup d'émail : mordançage total ou sélectif", "Dentine profonde : sélectif ou auto-mordançant", "Collage indirect : vérifier la compatibilité avec le ciment et le primaire"],
      },
    ],
    products: ["all-bond-universal", "select-hv-etch", "all-bond-3"],
    solution: "restauration-directe-posterieure",
  },
  {
    slug: "coiffage-pulpaire-silicate-de-calcium-photopolymerisable",
    title: "Coiffage pulpaire indirect : la place du silicate de calcium photopolymérisable",
    excerpt: "Pourquoi un fond de cavité au silicate de calcium modifié par résine simplifie la protection des cavités profondes.",
    category: "Protection pulpaire",
    date: "2026-11-10",
    readMinutes: 5,
    cover: "solution/coiffage-pulpaire-fonds-de-cavite",
    intro:
      "Dans les cavités profondes, l'objectif est double : protéger le complexe dentino-pulpaire et disposer d'une base stable sous la restauration. Les matériaux au silicate de calcium modifiés par résine, comme TheraCal LC, répondent à ces deux besoins.",
    sections: [
      {
        heading: "Ce qu'apporte le silicate de calcium",
        paragraphs: [
          "Ces matériaux libèrent du calcium et créent un environnement alcalin, favorable à la formation de dentine. La résine permet une prise à la lampe, immédiate : on peut enchaîner sur la restauration dans la même séance.",
        ],
      },
      {
        heading: "Mise en œuvre",
        paragraphs: ["Le matériau se place en couches fines au fond de la cavité, avant l'adhésif et le composite."],
        list: [
          "Isolation et nettoyage de la cavité",
          "Application en couche fine (1 mm maximum par couche)",
          "Photopolymérisation de chaque couche selon la notice",
          "Poursuite du protocole adhésif et de la restauration",
        ],
        tip: "Pour une base plus épaisse sous un composite, un fond de cavité dual comme TheraBase évite de multiplier les couches.",
      },
      {
        heading: "Quand orienter vers une autre prise en charge",
        paragraphs: [
          "Une exposition pulpaire franche, une symptomatologie de pulpite irréversible ou un saignement qui ne se contrôle pas relèvent d'un autre traitement. Le diagnostic reste toujours clinique.",
        ],
      },
    ],
    products: ["theracal-lc", "theracal-lc-mini", "therabase-ca-mini"],
    solution: "coiffage-pulpaire-fonds-de-cavite",
  },
  {
    slug: "coller-une-facette-ceramique-pas-a-pas",
    title: "Coller une facette en céramique, étape par étape",
    excerpt: "Essayage, préparation de l'intrados, préparation de la dent, collage : le protocole complet et les points de vigilance.",
    category: "Esthétique",
    date: "2026-10-28",
    readMinutes: 8,
    cover: "solution/collage-de-facettes",
    intro:
      "Le collage d'une facette en céramique vitreuse est un protocole exigeant, mais très reproductible quand chaque étape est respectée. Voici l'enchaînement recommandé avec la gamme Choice™ 2.",
    sections: [
      {
        heading: "1. Essayage et choix de la teinte",
        paragraphs: [
          "Les pâtes d'essai, assorties aux teintes du ciment, permettent de valider le rendu final avant le collage. Elles se rincent à l'eau et ne laissent pas de résidu.",
        ],
      },
      {
        heading: "2. Préparation de l'intrados",
        paragraphs: ["L'intrados en céramique vitreuse est mordancé à l'acide fluorhydrique, rincé, séché, puis silanisé."],
        list: ["Mordançage de l'intrados (Porcelain Etchant) selon le temps indiqué pour la céramique utilisée", "Rinçage et séchage", "Application du silane (BIS-SILANE ou Porcelain Primer) et séchage"],
        tip: "Après l'essayage, nettoyez l'intrados avant la silanisation : les contaminants de la cavité buccale réduisent l'adhésion.",
      },
      {
        heading: "3. Préparation de la dent",
        paragraphs: ["Mordançage de l'émail à l'acide phosphorique, rinçage, séchage, puis application de l'adhésif sans le polymériser si la notice le prévoit."],
      },
      {
        heading: "4. Collage et finitions",
        paragraphs: [
          "Le ciment photopolymérisable, stable en teinte, est déposé dans la facette. Après mise en place et élimination des excès, on photopolymérise chaque face. Les finitions se font avec des instruments fins.",
        ],
      },
    ],
    products: ["choice-2-try-in-paste-kit", "choice-2-veneer-cement", "porcelain-etchant", "bis-silane", "select-hv-etch"],
    solution: "collage-de-facettes",
  },
  {
    slug: "sceller-la-zircone-preparer-l-intrados",
    title: "Sceller la zircone : tout se joue sur l'intrados",
    excerpt: "Sablage, nettoyage, primaire au MDP : les trois gestes qui conditionnent la tenue d'une couronne en zircone.",
    category: "Prothèse",
    date: "2026-10-14",
    readMinutes: 5,
    cover: "solution/scellement-couronnes-zircone",
    intro:
      "La zircone ne se mordance pas comme une céramique vitreuse. Sa tenue repose sur une préparation mécanique et chimique de l'intrados, puis sur le choix d'un ciment adapté.",
    sections: [
      {
        heading: "Préparer mécaniquement",
        paragraphs: ["Un sablage doux à l'alumine, réalisé au laboratoire ou au cabinet, augmente la surface de collage."],
      },
      {
        heading: "Nettoyer après l'essayage",
        paragraphs: [
          "La salive contamine la zircone et l'acide phosphorique est inefficace pour la nettoyer. Une pâte de nettoyage dédiée comme ZirClean restaure une surface propre avant le primaire.",
        ],
      },
      {
        heading: "Primaire et ciment",
        paragraphs: ["Un primaire contenant du MDP, comme Z-Prime Plus, crée une liaison chimique avec la zircone. On termine avec un ciment résine dual ou auto-adhésif selon la rétention de la préparation."],
        list: ["Rétention favorable : ciment auto-adhésif (TheraCem)", "Rétention faible ou exigence esthétique : ciment résine dual (Duo-Link Universal) avec adhésif"],
      },
    ],
    products: ["zirclean", "z-prime-plus", "theracem-ca", "duo-link-universal"],
    solution: "scellement-couronnes-zircone",
  },
  {
    slug: "fraise-diamantee-ou-carbure-de-tungstene",
    title: "Fraise diamantée ou carbure de tungstène : laquelle pour quel geste ?",
    excerpt: "Abrasion ou coupe : comprendre la différence pour choisir la bonne fraise et préserver vos instruments.",
    category: "Instruments",
    date: "2026-09-30",
    readMinutes: 4,
    cover: "brand/komet",
    intro: "Les deux familles ne travaillent pas de la même façon. La fraise diamantée abrase, la fraise en carbure de tungstène coupe avec ses lames.",
    sections: [
      {
        heading: "Les fraises diamantées",
        paragraphs: ["Elles excellent sur l'émail et la céramique : préparations périphériques, congés, préparations pour facettes. Le grain détermine la vitesse de réduction et l'état de surface."],
        list: ["Grain gros : réduction rapide", "Grain standard : préparation", "Grain fin et extra-fin : finitions et polissage des limites"],
      },
      {
        heading: "Les fraises en carbure de tungstène",
        paragraphs: ["Leurs lames coupent net la dentine et les anciennes restaurations métalliques. Elles sont indiquées pour l'éviction carieuse, la dépose d'amalgames et les finitions de composites (modèles multi-lames)."],
      },
      {
        heading: "Prolonger la durée de vie",
        paragraphs: ["Respectez la vitesse recommandée, travaillez avec un spray suffisant et nettoyez puis stérilisez les instruments après chaque usage."],
        tip: "La forme flamme 862 et le cône arrondi 856 couvrent à eux seuls une grande partie des préparations courantes.",
      },
    ],
    products: ["komet-856", "komet-862", "komet-801", "komet-879"],
  },
  {
    slug: "composite-charges-spheriques-polissage",
    title: "Composites à charges sphériques : un poli plus simple et durable",
    excerpt: "Pourquoi la forme des charges change l'état de surface, et comment en tirer parti en restauration antérieure.",
    category: "Esthétique",
    date: "2026-09-16",
    readMinutes: 4,
    cover: "brand/tokuyama",
    intro:
      "Les composites Tokuyama Dental reposent sur des charges sphériques de taille contrôlée. Cette architecture influence directement le poli et sa tenue dans le temps.",
    sections: [
      {
        heading: "Ce que change la forme des charges",
        paragraphs: [
          "Des charges sphériques et homogènes laissent une surface plus régulière après polissage. Le brillant s'obtient plus vite et se maintient mieux qu'avec des charges irrégulières.",
        ],
      },
      {
        heading: "Choisir la bonne consistance",
        paragraphs: ["Un composite de restauration pour les volumes et les faces visibles, un fluide pour les fonds de cavité et les zones difficiles d'accès."],
        list: ["Restauration antérieure et postérieure : PALFIQUE LX5 ou PALFIQUE ASTERIA", "Fond de cavité, petites cavités : PALFIQUE Universal Flow"],
      },
      {
        heading: "Polir efficacement",
        paragraphs: ["Travaillez du plus abrasif au plus fin, sans chauffer la surface, et terminez par une pâte ou une brosse de polissage."],
      },
    ],
    products: ["palfique-lx5", "palfique-asteria", "palfique-universal-flow-medium"],
    solution: "restauration-directe-anterieure",
  },
];

export function getArticle(slug: string): JournalArticle | undefined {
  return journal.find((a) => a.slug === slug);
}

export const journalCategories: JournalCategory[] = ["Adhésion", "Esthétique", "Prothèse", "Protection pulpaire", "Instruments"];

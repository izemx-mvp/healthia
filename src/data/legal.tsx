import type { Brand, BrandId } from "@/config/brands";
import type { LegalSection } from "@/components/common/LegalPage";

export type LegalPageId = "confidentialite" | "cgv" | "mentions-legales";

interface LegalDoc {
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
}

/** What changes from one country's law and organisation to another. */
interface LegalCountry {
  updated: string;
  dataLaw: string;
  /** Appended to the rights section (e.g. the supervisory authority). */
  rightsExtra?: string;
  zoneWord: string;
  salesLaw: string;
  currency: string;
  deliveryPlace: string;
  payment: string;
  companyForm: string;
}

const countries: Record<BrandId, LegalCountry> = {
  dz: {
    updated: "7 décembre 2026",
    dataLaw:
      "Les traitements sont réalisés conformément à la loi n° 18-07 du 10 juin 2018 relative à la protection des personnes physiques dans le traitement des données à caractère personnel.",
    zoneWord: "wilaya",
    salesLaw: "conformément à la loi n° 18-05 du 10 mai 2018 relative au commerce électronique",
    currency: "dinars algériens",
    deliveryPlace: "à l'adresse du cabinet ou en Stop desk",
    payment: "Paiement à la livraison ou par virement bancaire.",
    companyForm: "entreprise unipersonnelle à responsabilité limitée",
  },
  ma: {
    updated: "8 décembre 2026",
    dataLaw:
      "Les traitements sont réalisés conformément à la loi n° 09-08 du 18 février 2009 relative à la protection des personnes physiques à l'égard du traitement des données à caractère personnel, sous le contrôle de la Commission nationale de contrôle de la protection des données à caractère personnel (CNDP).",
    rightsExtra: "Vous pouvez également adresser une réclamation à la CNDP.",
    zoneWord: "ville",
    salesLaw:
      "dans le respect de la loi n° 53-05 relative à l'échange électronique de données juridiques et des dispositions applicables de la loi n° 31-08 édictant des mesures de protection du consommateur",
    currency: "dirhams marocains (MAD)",
    deliveryPlace: "au cabinet ou en retrait dans nos locaux de Casablanca",
    payment: "Paiement à la livraison (espèces ou chèque) ou par virement bancaire.",
    companyForm: "société à responsabilité limitée, membre du groupe Healthia",
  },
};

/** Legal texts, shared structure; the country-specific parts come from `countries`. */
function buildLegal(brand: Brand, page: LegalPageId): LegalDoc {
  const { legalName, contact } = brand;
  const c = countries[brand.id];
  const updated = c.updated;

  if (page === "confidentialite") {
    return {
      title: "Politique de confidentialité",
      intro: `Comment ${legalName} collecte, utilise et protège vos données personnelles.`,
      updated,
      sections: [
        {
          id: "responsable",
          title: "Responsable du traitement",
          body: (
            <p>
              {legalName}, {contact.address}. Contact : {contact.email}, {contact.phone}.
            </p>
          ),
        },
        {
          id: "cadre",
          title: "Cadre légal",
          body: <p>{c.dataLaw}</p>,
        },
        {
          id: "donnees",
          title: "Données collectées",
          body: (
            <ul>
              <li>
                Identité et coordonnées : nom, cabinet, téléphone, e-mail, adresse, {c.zoneWord}.
              </li>
              <li>Informations professionnelles : spécialité, numéro d'ordre.</li>
              <li>Commandes : produits, quantités, mode de livraison et de paiement.</li>
              <li>
                Messages envoyés via les formulaires de contact, d'inscription et de candidature.
              </li>
            </ul>
          ),
        },
        {
          id: "finalites",
          title: "Finalités",
          body: (
            <ul>
              <li>Traiter et livrer vos commandes, vous contacter pour les confirmer.</li>
              <li>
                Gérer votre espace professionnel et l'affichage des prix réservés aux praticiens.
              </li>
              <li>
                Répondre à vos demandes et gérer les inscriptions aux événements et les
                candidatures.
              </li>
            </ul>
          ),
        },
        {
          id: "conservation",
          title: "Durée de conservation",
          body: (
            <p>
              Les données sont conservées pendant la durée de la relation commerciale, puis
              archivées pour la durée imposée par les obligations légales et comptables.
            </p>
          ),
        },
        {
          id: "stockage-local",
          title: "Stockage sur votre appareil",
          body: (
            <p>
              Le panier, les favoris et la session de l'espace pro sont enregistrés dans le stockage
              local de votre navigateur. Vous pouvez les effacer à tout moment depuis les réglages
              de votre navigateur.
            </p>
          ),
        },
        {
          id: "droits",
          title: "Vos droits",
          body: (
            <p>
              Vous disposez d'un droit d'accès, de rectification, d'opposition et de suppression de
              vos données. Pour l'exercer, écrivez à {contact.email}.
              {c.rightsExtra ? ` ${c.rightsExtra}` : ""}
            </p>
          ),
        },
      ],
    };
  }

  if (page === "cgv") {
    return {
      title: "Conditions générales de vente",
      intro: `Conditions applicables aux commandes passées auprès de ${legalName}.`,
      updated,
      sections: [
        {
          id: "objet",
          title: "Objet et champ d'application",
          body: (
            <p>
              Les présentes conditions régissent les ventes de produits dentaires conclues par{" "}
              {legalName} avec des professionnels de santé, établissements de soins, laboratoires et
              étudiants en médecine dentaire, {c.salesLaw}.
            </p>
          ),
        },
        {
          id: "clientele",
          title: "Clientèle professionnelle",
          body: (
            <p>
              Les produits proposés sont des dispositifs à usage professionnel. Les prix
              professionnels sont réservés aux titulaires d'un compte validé.
            </p>
          ),
        },
        {
          id: "commande",
          title: "Commande",
          body: (
            <p>
              La commande est enregistrée en ligne ou via WhatsApp, puis confirmée par téléphone par
              nos équipes. La confirmation précise la disponibilité, le montant total et le délai de
              livraison.
            </p>
          ),
        },
        {
          id: "prix",
          title: "Prix",
          body: (
            <p>
              Les prix sont indiqués en {c.currency}. Les frais de livraison sont communiqués lors
              de la confirmation. Les promotions sont valables dans la limite des stocks
              disponibles.
            </p>
          ),
        },
        {
          id: "livraison",
          title: "Livraison",
          body: (
            <p>
              {brand.deliveryText}, {c.deliveryPlace}. Le délai indicatif court à partir de la
              confirmation de la commande.
            </p>
          ),
        },
        {
          id: "paiement",
          title: "Paiement",
          body: (
            <p>{c.payment} En cas de virement, l'expédition intervient à réception des fonds.</p>
          ),
        },
        {
          id: "retours",
          title: "Réclamations et retours",
          body: (
            <p>
              Toute anomalie (produit endommagé, erreur de référence) doit être signalée dans les 48
              heures suivant la réception. Pour des raisons d'hygiène et de traçabilité, les
              produits ouverts ne sont ni repris ni échangés.
            </p>
          ),
        },
        {
          id: "contact",
          title: "Service client",
          body: (
            <p>
              {contact.phone} · {contact.email} · {contact.address}.
            </p>
          ),
        },
      ],
    };
  }

  return {
    title: "Mentions légales",
    intro: "Informations relatives à l'éditeur du site.",
    updated,
    sections: [
      {
        id: "editeur",
        title: "Éditeur",
        body: (
          <p>
            {legalName}, {c.companyForm}.
            <br />
            Siège : {contact.address}.
            <br />
            Téléphone : {contact.phone} · E-mail : {contact.email}.
          </p>
        ),
      },
      {
        id: "activite",
        title: "Activité",
        body: <p>Importation et distribution de produits et dispositifs dentaires.</p>,
      },
      {
        id: "marques",
        title: "Marques",
        body: (
          <p>
            BISCO, Tokuyama Dental, PALFIQUE, Komet et les noms de produits cités sont des marques
            de leurs propriétaires respectifs.
          </p>
        ),
      },
      {
        id: "propriete",
        title: "Propriété intellectuelle",
        body: (
          <p>
            Les contenus du site (textes, illustrations, mise en page) sont protégés. Toute
            reproduction sans autorisation est interdite.
          </p>
        ),
      },
      {
        id: "donnees",
        title: "Données personnelles",
        body: <p>Voir la politique de confidentialité.</p>,
      },
    ],
  };
}

export function getLegal(brand: Brand, page: LegalPageId): LegalDoc {
  return buildLegal(brand, page);
}

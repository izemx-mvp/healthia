/**
 * Brand contract shared by every country site of the group.
 * Adding a brand = one config file implementing `Brand`, one `[data-brand="<id>"]`
 * theme block in styles.css, and an entry in the registry (./index.ts).
 */
export type BrandId = "dz" | "ma";

export interface DeliveryOption {
  id: string;
  /** Delivered to the practice, or collected by the customer (drives the icon). */
  kind: "delivery" | "pickup";
  label: string;
  description: string;
  delay: string;
}

export interface PaymentMethod {
  id: string;
  label: string;
  description: string;
}

export interface CheckoutExtraField {
  name: string;
  label: string;
  placeholder?: string;
  required: boolean;
  /** Also asked at pro sign-up (stored on the account, prefilled at checkout). */
  onSignup?: boolean;
}

export interface BrandContact {
  address: string;
  street: string;
  city: string;
  postalCode: string;
  country: string;
  phone: string;
  /** International number, digits only, used for wa.me links. */
  whatsapp: string;
  email: string;
  /** Query used for the map embed. */
  mapQuery: string;
  hours: { days: string; time: string }[];
}

export interface BrandSocials {
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  tiktok?: string;
}

/** Icon keys usable from brand configs (mapped to icons in the components). */
export type BrandIconKey = "shield" | "package" | "handshake" | "target" | "badge" | "truck";

export interface BrandValue {
  icon: BrandIconKey;
  title: string;
  text: string;
}

/** Country-specific copy of the home page. Optional blocks render only when present. */
export interface BrandHomeCopy {
  heroEyebrow: string;
  /** H1 = lead + highlighted part (gradient). */
  heroTitle: { lead: string; highlight: string };
  /** Exactly three proof points, shown under the hero buttons. */
  heroProofs: [string, string, string];
  promo: { badge: string; title: string; description: string };
  /** Last step of the scroll story "Du fabricant à votre cabinet". */
  storyDeliveryTitle: string;
  /** "Sinnova en bref"-style block shown right after the hero. */
  intro?: {
    eyebrow: string;
    title: string;
    text: string;
    values: BrandValue[];
  };
}

/** Group membership block ("Membre du groupe Healthia"), shown when present. */
export interface BrandGroup {
  /** Sister brand presented as the group's parent. */
  parentId: BrandId;
  eyebrow: string;
  title: string;
  text: string;
  linkLabel: string;
}

export interface BrandAboutCopy {
  title: string;
  description: string;
  storyEyebrow: string;
  storyTitle: string;
  story: string[];
  /** Optional lead under "Mission et valeurs". */
  mission?: string;
  values: BrandValue[];
}

export interface Brand {
  id: BrandId;
  name: string;
  legalName: string;
  /** Public path of the full logo. */
  logo: string;
  logoWidth: number;
  logoHeight: number;
  /** Public path of the symbol only (square). */
  logoMark: string;
  favicon: string;
  baseline: string;
  description: string;
  currency: string;
  locale: string;
  countryName: string;
  /** Short location phrase used in copy, e.g. "en Algérie". */
  countryPhrase: string;
  deliveryZones: string[];
  deliveryZoneLabel: string;
  deliveryText: string;
  deliveryDelay: string;
  /** Short phrase used in copy, e.g. "au cabinet ou en Stop desk". */
  deliveryShort: string;
  /** Coverage figure, e.g. 69 wilayas / 12 régions. */
  coverage: { count: number; unit: string; phrase: string };
  deliveryOptions: DeliveryOption[];
  paymentMethods: PaymentMethod[];
  contact: BrandContact;
  socials: BrandSocials;
  checkoutExtraFields: CheckoutExtraField[];
  /** Origin used for absolute URLs (og, JSON-LD). */
  siteUrl: string;
  /** Footer copyright; "{year}" is replaced by the current year. */
  copyright: string;
  /** Extra sentence for the chatbot's delivery answer (cities, currency…). */
  chatDeliveryNote?: string;
  home: BrandHomeCopy;
  about: BrandAboutCopy;
  group?: BrandGroup;
}

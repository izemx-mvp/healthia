import { defineProduct, type BurType, type Product } from "./types";

interface BurRow {
  code: string;
  type: BurType;
  shape: string;
  grit?: string;
  shank: "FG" | "RA";
  sizes: string[];
  use: string;
  indications: string[];
  /** Professional prices, DZD (Healthia) and MAD (Sinnova). */
  price: number;
  priceMa: number;
  inStock?: boolean;
  featured?: number;
}

const GRIT_LABEL: Record<string, string> = {
  standard: "Grain moyen (bague bleue)",
  gros: "Grain gros (bague verte)",
  fin: "Grain fin (bague rouge)",
};

const rows: BurRow[] = [
  { code: "801", type: "diamant", shape: "Boule", grit: "standard", shank: "FG", sizes: ["010", "012", "014", "016", "018"], use: "Ouverture de cavité, éviction carieuse contrôlée et préparation des puits.", indications: ["Ouverture des cavités", "Préparation des puits et fissures", "Accès endodontique initial"], price: 3200, priceMa: 205, featured: 4 },
  { code: "835", type: "diamant", shape: "Cylindre bout plat", grit: "standard", shank: "FG", sizes: ["010", "012", "014"], use: "Réduction occlusale plane et parois de préparation parallèles.", indications: ["Préparations de cavités à parois parallèles", "Réduction occlusale"], price: 3200, priceMa: 205 },
  { code: "837", type: "diamant", shape: "Cylindre long bout plat", grit: "standard", shank: "FG", sizes: ["012", "014", "016"], use: "Préparations coronaires avec épaulement à angle droit.", indications: ["Préparation d'épaulements droits", "Parois axiales des préparations périphériques"], price: 3300, priceMa: 215 },
  { code: "850", type: "diamant", shape: "Cône bout arrondi", grit: "standard", shank: "FG", sizes: ["012", "014", "016", "018"], use: "Préparations périphériques avec congé, réduction axiale conique.", indications: ["Préparations pour couronnes avec congé", "Réduction axiale"], price: 3400, priceMa: 220, featured: 3 },
  { code: "856", type: "diamant", shape: "Cône bout arrondi", grit: "standard", shank: "FG", sizes: ["014", "016", "018", "021"], use: "Forme de référence pour la préparation en congé (chamfer) des couronnes.", indications: ["Préparation en congé pour couronnes céramiques et céramo-métalliques", "Réduction axiale"], price: 3400, priceMa: 220, featured: 6 },
  { code: "862", type: "diamant", shape: "Flamme", grit: "standard", shank: "FG", sizes: ["010", "012", "014", "016"], use: "Préparations interproximales, mise de dépouille et réduction des faces linguales.", indications: ["Séparation interproximale", "Réduction palatine et linguale", "Préparations pour facettes"], price: 3300, priceMa: 215 },
  { code: "863", type: "diamant", shape: "Flamme longue", grit: "standard", shank: "FG", sizes: ["012", "014", "016"], use: "Préparations à limite fine et accès interproximaux profonds.", indications: ["Préparation en lame de couteau", "Accès interproximal"], price: 3300, priceMa: 215 },
  { code: "868", type: "diamant", shape: "Cône pointu", grit: "standard", shank: "FG", sizes: ["012", "014", "016"], use: "Séparation interproximale et ouverture des embrasures.", indications: ["Séparation interproximale", "Ouverture des contacts avant préparation"], price: 3300, priceMa: 215, inStock: false },
  { code: "879", type: "diamant", shape: "Cône long bout arrondi", grit: "standard", shank: "FG", sizes: ["012", "014", "016", "018"], use: "Congé fin et réduction axiale sur dents longues.", indications: ["Préparations en congé léger", "Préparations pour facettes et couronnes céramiques"], price: 3400, priceMa: 220, featured: 3 },
  { code: "881", type: "diamant", shape: "Cylindre bout arrondi", grit: "standard", shank: "FG", sizes: ["010", "012", "014", "016"], use: "Préparations avec congé arrondi et réduction axiale parallèle.", indications: ["Préparation de congés arrondis", "Inlays et onlays"], price: 3300, priceMa: 215 },
  { code: "6856", type: "diamant", shape: "Cône bout arrondi", grit: "gros", shank: "FG", sizes: ["016", "018", "021"], use: "Version grain gros de la 856 pour une réduction rapide des volumes.", indications: ["Réduction rapide des préparations pour couronnes", "Dépose de restaurations anciennes"], price: 3500, priceMa: 225, inStock: false },
  { code: "8856", type: "diamant", shape: "Cône bout arrondi", grit: "fin", shank: "FG", sizes: ["014", "016", "018"], use: "Finition du congé après préparation à la 856 ou 6856.", indications: ["Finition des limites cervicales", "Lissage des parois axiales"], price: 3500, priceMa: 225 },
  { code: "8862", type: "diamant", shape: "Flamme", grit: "fin", shank: "FG", sizes: ["010", "012", "014"], use: "Finition des composites et des limites de préparation.", indications: ["Finition et mise en forme des composites", "Finition des limites de préparation"], price: 3500, priceMa: 225, featured: 5 },
  { code: "H1", type: "carbure", shape: "Boule", shank: "RA", sizes: ["010", "014", "018", "023"], use: "Éviction de la dentine cariée à basse vitesse, avec un excellent contrôle tactile.", indications: ["Éviction carieuse", "Dépose de fonds de cavité"], price: 4200, priceMa: 270, featured: 5 },
  { code: "H2", type: "carbure", shape: "Cône renversé", shank: "RA", sizes: ["008", "010", "012"], use: "Création de contre-dépouilles et mise de fond plat.", indications: ["Contre-dépouilles de rétention", "Aplanissement du fond de cavité"], price: 4200, priceMa: 270 },
  { code: "H21", type: "carbure", shape: "Cylindre bout plat", shank: "FG", sizes: ["010", "012"], use: "Préparations de cavités à parois nettes et dépose d'amalgames.", indications: ["Préparations cavitaires", "Dépose d'obturations"], price: 4500, priceMa: 290 },
  { code: "H31", type: "carbure", shape: "Cylindre à denture croisée", shank: "FG", sizes: ["010", "012"], use: "Découpe et dépose de couronnes métalliques et céramo-métalliques.", indications: ["Découpe de couronnes", "Dépose de bridges"], price: 4800, priceMa: 310 },
  { code: "H33L", type: "carbure", shape: "Cylindre long", shank: "FG", sizes: ["010", "012"], use: "Préparations profondes à parois parallèles et dépose d'obturations.", indications: ["Préparations profondes", "Dépose d'obturations"], price: 4800, priceMa: 310, inStock: false },
  { code: "H379", type: "carbure", shape: "Œuf (finition)", shank: "FG", sizes: ["014", "018", "023"], use: "Finition des faces occlusales et palatines des composites.", indications: ["Finition occlusale des composites", "Finition des faces palatines"], price: 4900, priceMa: 315 },
  { code: "H48L", type: "carbure", shape: "Flamme longue (finition)", shank: "FG", sizes: ["010", "012"], use: "Finition fine des composites et des limites de préparation.", indications: ["Finition des composites", "Lissage des limites cervicales"], price: 4900, priceMa: 315, featured: 4 },
];

function toProduct(row: BurRow): Product {
  const isDiamond = row.type === "diamant";
  const material = isDiamond ? "Fraise diamantée" : "Fraise en carbure de tungstène";
  const shankLabel = row.shank === "FG" ? "FG (turbine)" : "RA (contre-angle)";
  const gritLabel = row.grit ? GRIT_LABEL[row.grit] : undefined;
  const specs: Record<string, string> = {
    Type: material,
    Forme: row.shape,
    Tige: shankLabel,
    "Diamètres disponibles": row.sizes.map((s) => `${s} (${Number(s) / 10} mm)`).join(", "),
    Conditionnement: "Boîte de 5 fraises",
  };
  if (gritLabel) specs["Granulométrie"] = gritLabel;

  return defineProduct({
    slug: `komet-${row.code.toLowerCase()}`,
    name: `Komet ${row.code} — ${row.shape}`,
    reference: `${row.code}.${row.shank === "FG" ? "314" : "204"}`,
    brand: "komet",
    uses: ["mordancage"],
    type: row.type,
    form: "bur",
    packaging: `Boîte de 5 fraises, tige ${shankLabel}`,
    variants: [{ label: "Diamètre (1/10 mm)", options: row.sizes }],
    shortDescription: `${material} ${row.shape.toLowerCase()}. ${row.use}`,
    description: `${material} Komet de forme ${row.shape.toLowerCase()}, tige ${shankLabel}. ${row.use} ${
      isDiamond
        ? `Le diamant est fixé par galvanoplastie pour une coupe régulière et durable${gritLabel ? ` ; ${gritLabel.toLowerCase()}` : ""}.`
        : "Les lames en carbure de tungstène offrent une coupe franche et un excellent contrôle tactile."
    }`,
    indications: row.indications,
    instructions: [
      isDiamond
        ? "Utiliser sous spray d'eau abondant (≥ 50 ml/min) à la vitesse recommandée."
        : "Travailler à vitesse modérée, avec pression légère.",
      "Ne pas dépasser la vitesse maximale indiquée sur l'emballage.",
      "Nettoyer, désinfecter et stériliser avant chaque utilisation.",
    ],
    specs,
    prices: { dz: row.price, ma: row.priceMa },
    inStock: row.inStock ?? true,
    featured: row.featured ?? 0,
  });
}

export const kometProducts: Product[] = rows.map(toProduct);

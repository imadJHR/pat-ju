import { products } from "@/data/products";
import type { Product } from "@/types/product";
import { SITE_URL } from "@/lib/site";

export { SITE_URL } from "@/lib/site";
export const PRODUCT_PRICE_FILTER_MAX = Math.max(500, ...products.map(product => product.price));

export type NormalizedUnit = "kg" | "piece";
export type CategoryKey = "patisseries" | "boulangerie" | "viennoiserie" | "beldi" | "sale";

export const PUBLIC_CATEGORIES: Record<CategoryKey, string> = {
  patisseries: "Pâtisseries",
  boulangerie: "Boulangerie",
  viennoiserie: "Viennoiserie",
  beldi: "Beldi",
  sale: "Salé",
};

const CATEGORY_BY_NORMALIZED: Record<string, CategoryKey> = {
  patisseries: "patisseries",
  pastries: "patisseries",
  حلويات: "patisseries",
  boulangerie: "boulangerie",
  bakery: "boulangerie",
  مخبوزات: "boulangerie",
  viennoiserie: "viennoiserie",
  beldi: "beldi",
  sale: "sale",
  salé: "sale",
};

function normalizeText(value: string): string {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

export function normalizeCategoryKey(product: Product): CategoryKey | null {
  const values = [product.category.fr, product.category.en, product.category.ar].filter(Boolean);
  for (const value of values) {
    const key = CATEGORY_BY_NORMALIZED[normalizeText(value)];
    if (key) return key;
  }
  return null;
}

export function normalizeUnit(product: Product): NormalizedUnit {
  return product.unit === "piece" ? "piece" : "kg";
}

export function slugifyProductName(name: string): string {
  const slug = name.toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, "")
    .replace(/&/g, " et ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
  return slug || "produit";
}

const duplicateIds = new Set([...products.reduce((counts, product) => {
  counts.set(product.id, (counts.get(product.id) || 0) + 1);
  return counts;
}, new Map<string, number>())].filter(([, count]) => count > 1).map(([id]) => id));

const eligibleRawProducts = products.filter(product => {
  const hasName = Boolean(product.name.fr.trim() || product.name.en.trim() || product.name.ar.trim());
  const hasImage = Boolean(product.images?.[0]);
  return hasName && hasImage && Number.isFinite(product.price) && product.price >= 0 &&
    Boolean(normalizeCategoryKey(product)) && !duplicateIds.has(product.id);
});

const nameCounts = eligibleRawProducts.reduce((counts, product) => {
  const base = slugifyProductName(product.name.fr || product.name.en || product.name.ar);
  counts.set(base, (counts.get(base) || 0) + 1);
  return counts;
}, new Map<string, number>());

function productSlug(product: Product): string {
  const establishedSlugs: Record<string, string> = {
    "47": "pain-aux-chocolat",
    "59": "nems-aux-poulet",
    "67": "moffin-chocolat",
  };
  if (establishedSlugs[product.id]) return establishedSlugs[product.id];

  const base = slugifyProductName(product.name.fr || product.name.en || product.name.ar);
  return nameCounts.get(base)! > 1 ? `${base}-${product.id}` : base;
}

export type PublicProduct = Product & {
  slug: string;
  url: string;
  normalizedUnit: NormalizedUnit;
  categoryKey: CategoryKey;
  categoryLabel: string;
};

export const publicProducts: PublicProduct[] = eligibleRawProducts.map(product => {
  const categoryKey = normalizeCategoryKey(product)!;
  const slug = productSlug(product);
  return {
    ...product,
    slug,
    url: `${SITE_URL}/products/${slug}`,
    normalizedUnit: normalizeUnit(product),
    categoryKey,
    categoryLabel: PUBLIC_CATEGORIES[categoryKey],
  };
});

const productsBySlug = new Map(publicProducts.map(product => [product.slug, product]));
const productsById = new Map(publicProducts.map(product => [product.id, product]));

export function getPublicProductBySlug(slug: string): PublicProduct | undefined {
  return productsBySlug.get(slug);
}

export function getPublicProductsByIds(ids: readonly string[]): PublicProduct[] {
  return ids.flatMap(id => {
    const product = productsById.get(id);
    return product ? [product] : [];
  });
}

export function getPublicProductsByCategory(categoryKey: CategoryKey): PublicProduct[] {
  return publicProducts.filter(product => product.categoryKey === categoryKey);
}

const duplicateIdentityGroups = [
  new Set(["7", "8", "9"]),
  new Set(["14", "15", "16", "17", "18", "19"]),
  new Set(["31", "42"]),
  new Set(["52", "71"]),
];

export function getRelatedPublicProducts(product: PublicProduct, count = 6): PublicProduct[] {
  const categoryProducts = publicProducts.filter(item =>
    item.categoryKey === product.categoryKey && item.id !== product.id && item.slug !== product.slug &&
    !duplicateIdentityGroups.some(group => group.has(product.id) && group.has(item.id))
  );
  const currentIndex = publicProducts.findIndex(item => item.id === product.id && item.slug === product.slug);
  if (currentIndex < 0) return [];

  const candidates = publicProducts.slice(currentIndex + 1).concat(publicProducts.slice(0, currentIndex));
  return candidates.filter(item => categoryProducts.some(candidate => candidate.id === item.id)).slice(0, count);
}

export function getCatalogDataIssues() {
  return {
    duplicateIds: [...duplicateIds],
  };
}

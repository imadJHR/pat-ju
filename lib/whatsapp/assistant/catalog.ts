import "server-only";
import type { Product } from "@/types/product";
import { getPublicProductsByIds, normalizeUnit, publicProducts, SITE_URL } from "@/lib/public-catalog";
import { normalize } from "./language";
import { ASSISTANT_CONFIG } from "./config";

// Alias expansion changes search vocabulary, never the underlying product facts.
const groups = [
  ["gateau", "gateaux", "cake", "cakes", "كيك", "كيكه", "كعك", "كعكه", "كاتو", "gato"],
  ["chocolat", "chocolats", "chocolate", "chocolates", "choco", "chokola", "chocolaté", "شكلاط", "شوكولاتة", "شوكولا", "شوكولاته"],
  ["patisserie", "patisseries", "pastry", "pastries", "sweets", "حلويات", "حلوى", "حلوه", "7lwa", "7lويات"],
  ["anniversaire", "birthday", "ميلاد", "عيدميلاد"],
  ["fraise", "fraises", "strawberry", "فراوله", "فريز"],
  ["pistache", "pistachio", "فستق"],
  ["amande", "amandes", "almond", "almonds", "لوز"],
  ["vanille", "vanilla", "فانيلا"],
  ["citron", "lemon", "ليمون", "حامض"],
  ["caramel", "كراميل"], ["noisette", "hazelnut", "بندق"],
  ["framboise", "raspberry", "توت"], ["pain", "bread", "خبز"],
  ["gazelle", "ghzal", "ghzale", "kaab", "ka3b", "kaab el", "كعب الغزال", "كعب", "الغزال"],
];
const aliases = new Map(groups.flatMap(group => group.map(word => [normalize(word), group[0]] as const)));
const stop = new Set(normalize("bghit bghiti bghina 3ndkom 3ndkoum wach katdirou je cherche recherche veux voudrais vous avez avezvous un une des du de d au aux a la le les l el il et en pour bonjour salam svp merci please i want would like looking for do you have some any with and the is there عندكم عندك بغيت اريد ابحث عن هل لديكم لديكم كاين شي شنو الثمن taman ch7al had dyal b 3afak chno ncommandi commander order عيد prix price dh mad kg").split(" "));

function tokens(value: string): string[] {
  return normalize(value).split(" ").filter(Boolean).map(token => {
    const arabicBare = token.replace(/^(?:بال|ال|ب(?=شوك|فرا|فست|كرام|لوز))/, "");
    return aliases.get(token) ?? aliases.get(arabicBare) ?? token;
  });
}

function closeWord(a: string, b: string): boolean {
  if (a === b) return true;
  if (a.length < 5 || b.length < 5 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (a.length >= b.length) i++;
    if (b.length >= a.length) j++;
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

export type CatalogProduct = Pick<Product, "id" | "name" | "description" | "category" | "ingredients" | "inStock" | "quantityStep"> & {
  price: number | null;
  unit: "kg" | "piece";
  url?: string;
  imageUrl?: string;
};

function publicImageUrl(src: string | undefined): string | undefined {
  if (!src) return undefined;
  if (src.startsWith("https://")) return src;
  if (src.startsWith("/")) return `${SITE_URL}${src}`;
  return undefined;
}

export function productContext(product: Product): CatalogProduct {
  return {
    id: product.id, name: product.name, description: product.description,
    category: product.category, ingredients: product.ingredients, inStock: product.inStock,
    price: Number.isFinite(product.price) && product.price >= 0 ? product.price : null,
    unit: normalizeUnit(product), quantityStep: product.quantityStep,
    url: "url" in product && typeof product.url === "string" ? product.url : undefined,
    imageUrl: publicImageUrl(product.images?.[0]),
  };
}

export function getProductsByIds(ids: readonly string[]): CatalogProduct[] {
  return getPublicProductsByIds(ids).map(productContext).slice(0, ASSISTANT_CONFIG.maxProducts);
}

export function searchProducts(query: string, source: readonly Product[] = publicProducts): CatalogProduct[] {
  // Quantity attached to a unit is not a catalog/price filter. Bare prices remain searchable.
  const searchText = query.replace(/\b\d+(?:[.,]\d+)?\s*(?:kg|kilos?|g|pieces?|pièces?|pcs)\b/gi, " ");
  const terms = [...new Set(tokens(searchText).filter(token => !stop.has(token)))];
  if (!terms.length) return [];
  return source.map(product => {
    // Future optional metadata can be searched without fabricating it today.
    const extra = product as Product & { tags?: string[]; flavor?: string; subcategory?: string };
    const name = tokens(Object.values(product.name).join(" "));
    const category = tokens(Object.values(product.category).join(" "));
    const details = tokens([...Object.values(product.description), ...Object.values(product.ingredients).flat(),
      ...(extra.tags ?? []), extra.flavor ?? "", extra.subcategory ?? "", String(product.price)].join(" "));
    let score = 0;
    for (const term of terms) {
      const weight = name.some(word => closeWord(term, word)) ? 6
        : category.some(word => closeWord(term, word)) ? 3
        : details.some(word => closeWord(term, word)) ? 1 : 0;
      // All meaningful terms must match: "chocolat licorne" is not a real match.
      if (!weight) return { product, score: 0 };
      score += weight;
    }
    return { product, score };
  }).filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score || Number(b.product.inStock) - Number(a.product.inStock))
    .slice(0, ASSISTANT_CONFIG.maxProducts).map(item => productContext(item.product));
}

export function catalogAlternatives(): CatalogProduct[] {
  return publicProducts.filter(product => product.inStock).slice(0, ASSISTANT_CONFIG.maxProducts).map(productContext);
}

export function referencedProductIds(message: string, previousIds: string[]): string[] {
  const value = normalize(message);
  const ordinals = [
    /\b(premier|premiere|first|lowel|lwel|louwel)\b|الاول/,
    /\b(deuxieme|second|tani|taniya)\b|الثاني|التاني/,
    /\b(troisieme|third|talet|talt)\b|الثالث|التالت/,
  ];
  const index = ordinals.findIndex(pattern => pattern.test(value));
  if (index >= 0) return previousIds[index] ? [previousIds[index]] : [];
  if (/\b(celui|celle|ca|this|that|it|had|hada|hadi|taman|combien|prix|price)\b|الثمن|ثمن|هذا|هادا/.test(value)) return previousIds;
  return [];
}

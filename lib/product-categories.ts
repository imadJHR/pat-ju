import type { Metadata } from "next";
import type { CategoryKey, PublicProduct } from "@/lib/public-catalog";
import { PUBLIC_CATEGORIES, getPublicProductsByCategory, SITE_URL } from "@/lib/public-catalog";

export interface ProductCategorySeo {
  slug: string;
  key: Exclude<CategoryKey, "sale">;
  label: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  supportingCopy: string;
}

export const PRODUCT_CATEGORY_PAGES = [
  {
    slug: "patisseries",
    key: "patisseries",
    label: PUBLIC_CATEGORIES.patisseries,
    title: "Pâtisseries & Gâteaux | Les Jumeaux",
    description: "Parcourez les pâtisseries et gâteaux du catalogue Les Jumeaux. Consultez les fiches produits pour leurs formats, prix et disponibilités.",
    h1: "Pâtisseries et gâteaux Les Jumeaux",
    intro: "Cette sélection réunit les références que le catalogue Les Jumeaux classe dans la catégorie Pâtisseries. Elle permet de parcourir au même endroit des gâteaux, tartes, cakes, desserts individuels et autres produits tels qu’ils sont nommés dans leurs fiches. Les références et leur disponibilité peuvent évoluer dans le catalogue; chaque fiche produit reste la source à consulter pour voir son nom, son image, son prix, son format et les informations propres à cette référence. Utilisez les liens de pagination pour parcourir l’ensemble de la sélection sans dépendre d’un filtre interactif.",
    supportingCopy: "Vous cherchez une autre famille de produits ? Les catégories Beldi, Viennoiserie et Boulangerie disposent chacune de leur propre sélection. Pour une demande de gâteau personnalisé, consultez le formulaire dédié; les détails et le prix sont confirmés après étude de la demande.",
  },
  {
    slug: "beldi",
    key: "beldi",
    label: PUBLIC_CATEGORIES.beldi,
    title: "Pâtisseries Marocaines & Beldi | Les Jumeaux",
    description: "Découvrez la sélection Beldi des Jumeaux et parcourez les fiches de pâtisseries marocaines, avec prix et informations disponibles au catalogue.",
    h1: "Pâtisseries beldi et spécialités marocaines",
    intro: "La catégorie Beldi rassemble les produits que le catalogue Les Jumeaux présente dans cette famille de pâtisseries marocaines. Cette page vous permet de parcourir les références disponibles sans attribuer aux produits une recette, une composition ou une méthode de préparation qui ne serait pas confirmée dans leur fiche. Les noms affichés sont ceux du catalogue; ouvrez une page produit pour consulter son image, son prix, son format, sa disponibilité et toute information spécifique publiée. La sélection est répartie sur plusieurs pages afin que chaque référence reste accessible par un lien direct.",
    supportingCopy: "Pour élargir votre recherche, explorez également les catégories Pâtisseries, Viennoiserie et Boulangerie. Les caractéristiques et informations propres à un produit doivent être vérifiées sur sa fiche dédiée, plutôt que déduites de son appartenance à une catégorie.",
  },
  {
    slug: "viennoiserie",
    key: "viennoiserie",
    label: PUBLIC_CATEGORIES.viennoiserie,
    title: "Viennoiseries | Les Jumeaux",
    description: "Parcourez les viennoiseries Les Jumeaux, dont croissants, pains au chocolat et pains suisses référencés au catalogue.",
    h1: "Viennoiseries Les Jumeaux",
    intro: "Cette page regroupe les produits actuellement classés en Viennoiserie dans le catalogue Les Jumeaux. Les références visibles comprennent notamment des croissants, des pains au chocolat, des pains suisses, des schnecks et des danoises, selon les noms publiés dans les fiches. La sélection vous permet de parcourir ces produits et d’ouvrir leur page individuelle pour consulter les informations disponibles, notamment le prix, le format et la disponibilité. Les détails affichés sur chaque fiche concernent uniquement le produit correspondant; ils ne sont pas généralisés à l’ensemble de la catégorie.",
    supportingCopy: "Les liens en bas de la sélection donnent accès aux pages suivantes sans action JavaScript. Vous pouvez aussi revenir au catalogue complet ou découvrir les catégories Pâtisseries, Beldi et Boulangerie si votre recherche porte sur une autre famille de produits.",
  },
  {
    slug: "boulangerie",
    key: "boulangerie",
    label: PUBLIC_CATEGORIES.boulangerie,
    title: "Boulangerie & Pains | Les Jumeaux",
    description: "Consultez les pains, baguettes et références de boulangerie Les Jumeaux listés au catalogue, avec accès direct aux fiches produits.",
    h1: "Pains et boulangerie Les Jumeaux",
    intro: "La sélection Boulangerie rassemble les références que Les Jumeaux classe dans cette catégorie. Les noms du catalogue comprennent des baguettes, différents pains et des sandwichs. Cette page facilite leur découverte et donne accès à une fiche individuelle pour chaque produit. Consultez cette fiche pour connaître les informations effectivement publiées, comme le prix, le format, l’image et la disponibilité. La présence d’un produit dans cette catégorie sert à organiser le catalogue; elle ne constitue pas une indication supplémentaire sur sa recette ou sa préparation.",
    supportingCopy: "La pagination permet de parcourir toute la sélection à partir de liens HTML. Pour voir les autres familles de l’offre, revenez au catalogue ou consultez les pages Pâtisseries, Beldi et Viennoiserie. Les produits salés restent accessibles depuis le filtre correspondant du catalogue général.",
  },
] satisfies readonly ProductCategorySeo[];

const categoryBySlug = new Map(PRODUCT_CATEGORY_PAGES.map(category => [category.slug, category]));
const categoryByKey = new Map(PRODUCT_CATEGORY_PAGES.map(category => [category.key, category]));

export function getProductCategoryBySlug(slug: string): ProductCategorySeo | undefined {
  return categoryBySlug.get(slug);
}

export function getProductCategoryByKey(key: CategoryKey): ProductCategorySeo | undefined {
  if (key === "sale") return undefined;
  return categoryByKey.get(key);
}

export function getProductsForCategory(category: ProductCategorySeo): PublicProduct[] {
  return getPublicProductsByCategory(category.key);
}

export function getCategoryPageCount(category: ProductCategorySeo, perPage: number): number {
  return Math.max(1, Math.ceil(getProductsForCategory(category).length / perPage));
}

export function getCategoryCanonical(category: ProductCategorySeo, page = 1, perPage = 12): string {
  const pageCount = getCategoryPageCount(category, perPage);
  const safePage = Math.min(pageCount, Math.max(1, Math.floor(page) || 1));
  const base = `${SITE_URL}/products/${category.slug}`;
  return safePage > 1 ? `${base}?page=${safePage}` : base;
}

export function getProductCategoryMetadata(category: ProductCategorySeo, page = 1): Metadata {
  const safePage = Math.min(getCategoryPageCount(category, 12), Math.max(1, Math.floor(page) || 1));
  const paginatedTitle = safePage > 1 ? `${category.title} | Page ${safePage}` : category.title;
  const paginatedDescription = safePage > 1 ? `${category.description} Page ${safePage} de la sélection.` : category.description;
  const canonical = getCategoryCanonical(category, safePage);

  return {
    title: { absolute: paginatedTitle },
    description: paginatedDescription,
    alternates: { canonical },
    openGraph: {
      title: paginatedTitle,
      description: paginatedDescription,
      url: canonical,
      type: "website",
      locale: "fr_MA",
      siteName: "Pâtisseries Les Jumeaux",
      images: [{ url: `${SITE_URL}/a1.jpg`, alt: category.h1 }],
    },
    twitter: {
      card: "summary_large_image",
      title: paginatedTitle,
      description: paginatedDescription,
      images: [`${SITE_URL}/a1.jpg`],
    },
  };
}

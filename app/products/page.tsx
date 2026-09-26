import type { Metadata } from "next"
import ProductsClient from "./ProductsClient"
import { siteUrl } from "@/lib/site";
import { publicProducts } from "@/lib/public-catalog";

type ProductsPageProps = {
  searchParams: Promise<{ page?: string; category?: string; q?: string }>;
};

const catalogMetadata: Metadata = {
  title: { absolute: "Pâtisseries & Gâteaux | Catalogue Les Jumeaux" },
  description: "Parcourez le catalogue Les Jumeaux : pâtisseries, gâteaux, pâtisseries Beldi, viennoiseries, boulangerie et créations salées.",

  openGraph: {
    title: "Pâtisseries & Gâteaux | Catalogue Les Jumeaux",
    description: "Parcourez les catégories de pâtisseries, gâteaux, viennoiseries, boulangerie et créations salées du catalogue Les Jumeaux.",
    type: "website",
    locale: "fr_MA",
    url: siteUrl("/products"),
    siteName: "Pâtisseries Les Jumeaux",
    images: [
      {
        url: siteUrl("/a1.jpg"),
        alt: "Sélection de pâtisseries Les Jumeaux",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Pâtisseries & Gâteaux | Catalogue Les Jumeaux",
    description: "Pâtisseries, gâteaux, viennoiseries, boulangerie et créations salées au catalogue Les Jumeaux.",
    images: [siteUrl("/a1.jpg")],
  },

  alternates: {
    canonical: siteUrl("/products"),
    languages: {
      fr: "/products",
    },
  },
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const requestedPage = Number(params.page);
  const initialPage = Number.isFinite(requestedPage) && requestedPage >= 1
    ? Math.min(Math.floor(requestedPage), catalogPageCount)
    : 1;
  return <ProductsClient key={`${initialPage}:${params.category || "all"}:${params.q || ""}`} initialPage={initialPage} initialCategory={params.category || "all"} initialQuery={params.q || ""} />;
}

const PRODUCTS_PER_PAGE = 12;
const catalogPageCount = Math.ceil(publicProducts.length / PRODUCTS_PER_PAGE);

export async function generateMetadata({ searchParams }: ProductsPageProps): Promise<Metadata> {
  const params = await searchParams;
  const requestedPage = Number(params.page);
  const page = Number.isFinite(requestedPage) && requestedPage >= 1
    ? Math.min(Math.floor(requestedPage), catalogPageCount)
    : 1;

  if (params.category || params.q || page === 1) return catalogMetadata;

  const canonical = `${siteUrl("/products")}?page=${page}`;
  const title = `Pâtisseries & Gâteaux | Catalogue Les Jumeaux | Page ${page}`;
  const description = `Page ${page} sur ${catalogPageCount} du catalogue Les Jumeaux. Parcourez les pâtisseries, gâteaux, viennoiseries, produits de boulangerie et créations salées.`;

  return {
    ...catalogMetadata,
    title: { absolute: title },
    description,
    alternates: { canonical },
    openGraph: { ...catalogMetadata.openGraph, title, description, url: canonical },
    twitter: { ...catalogMetadata.twitter, title, description },
  };
}

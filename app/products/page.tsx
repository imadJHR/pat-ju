import type { Metadata } from "next"
import ProductsClient from "./ProductsClient"
import { Suspense } from 'react'

export const metadata: Metadata = {
  title: "Pâtisseries Les Jumeaux Casablanca | Produits Marocains Traditionnels",
  description:
    "Découvrez la collection exclusive de Pâtisseries Les Jumeaux à Casablanca : Chebakia, cornes de gazelle, baklava, makroudh et autres gâteaux marocains traditionnels. Livraison rapide partout au Maroc.",
  keywords:
    "pâtisseries marocaines, pâtisseries Casablanca, Chebakia, cornes de gazelle, baklava, makroudh, gâteaux marocains, gâteaux traditionnels, pâtisserie marocaine en ligne, livraison pâtisseries Maroc",

  openGraph: {
    title: "Pâtisseries Les Jumeaux | Pâtisseries Marocaines Authentiques",
    description:
      "Savourez l'authenticité des pâtisseries marocaines avec Les Jumeaux à Casablanca : Chebakia, cornes de gazelle, baklava et bien plus.",
    type: "website",
    locale: "fr_MA",
    url: "https://lesjumeaux.ma/products",
    siteName: "Pâtisseries Les Jumeaux",
    images: [
      {
        url: "https://lesjumeaux.ma/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Pâtisseries marocaines Les Jumeaux - Chebakia, cornes de gazelle, baklava",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Pâtisseries Les Jumeaux | Produits Marocains Authentiques",
    description:
      "Découvrez les meilleures pâtisseries marocaines à Casablanca : Chebakia, cornes de gazelle, baklava, makroudh et plus.",
    images: ["https://lesjumeaux.ma/images/twitter-card.jpg"],
  },

  alternates: {
    canonical: "https://lesjumeaux.ma/products",
    languages: {
      fr: "/products",
    },
  },
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div>Chargement...</div>}>
      <ProductsClient />
    </Suspense>
  )
}

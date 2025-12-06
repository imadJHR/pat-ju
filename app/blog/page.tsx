// /app/blog/page.tsx

import type { Metadata } from "next"
import BlogPageClient from "./BlogPageClient"

export const metadata: Metadata = {
  title: "Blog | Pâtisseries Les Jumeaux — Recettes & Tradition Marocaine",
  description:
    "Découvrez le blog des Pâtisseries Les Jumeaux : recettes marocaines traditionnelles, secrets de pâtisserie, conseils culinaires et histoires de notre héritage sucré.",
  keywords:
    "blog pâtisseries marocaines, recettes marocaines, Chebakia, cornes de gazelle, baklava, tradition culinaire marocaine, héritage marocain, pâtisserie artisanale",
  
  openGraph: {
    title: "Blog | Pâtisseries Les Jumeaux — Recettes & Tradition Marocaine",
    description:
      "Plongez dans l’univers des douceurs marocaines : recettes, astuces, secrets de pâtisserie et histoire de notre tradition culinaire.",
    type: "website",
    locale: "fr_MA",
    url: "https://lesjumeaux.ma/blog",
    siteName: "Pâtisseries Les Jumeaux",
    images: [
      {
        url: "https://lesjumeaux.ma/images/blog-og.jpg",
        width: 1200,
        height: 630,
        alt: "Blog des Pâtisseries Les Jumeaux — Recettes marocaines traditionnelles",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Blog Pâtisseries Les Jumeaux — Secrets de la Pâtisserie Marocaine",
    description:
      "Recettes authentiques, conseils de pâtisserie artisanale et histoires gourmandes des Pâtisseries Les Jumeaux.",
    images: ["https://lesjumeaux.ma/images/blog-twitter.jpg"],
  },

  alternates: {
    canonical: "https://lesjumeaux.ma/blog",
  },
}

export default function BlogPage() {
  return <BlogPageClient />
}

// /app/blog/page.tsx

import type { Metadata } from "next"
import BlogPageClient from "./BlogPageClient"
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Blog Les Jumeaux : thé marocain, chebakia et ingrédients" },
  description: "Articles de culture culinaire autour du thé marocain, de la chebakia et des ingrédients courants. Repères généraux, distincts des fiches produits du catalogue.",
  
  openGraph: {
    title: "Blog Les Jumeaux : thé marocain, chebakia et ingrédients",
    description: "Articles de culture culinaire autour du thé marocain, de la chebakia et des ingrédients courants.",
    type: "website",
    locale: "fr_MA",
    url: siteUrl("/blog"),
    siteName: "Pâtisserie Les Jumeaux",
    images: [
      {
        url: siteUrl("/blog2.png"),
        alt: "Thé versé dans des verres, entouré de plusieurs pâtisseries marocaines",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Blog Les Jumeaux | Conseils et traditions pâtissières",
    description: "Articles autour des pâtisseries marocaines, du thé et des ingrédients des douceurs.",
    images: [siteUrl("/blog2.png")],
  },

  alternates: {
    canonical: siteUrl("/blog"),
  },
}

export default function BlogPage() {
  return <BlogPageClient />
}

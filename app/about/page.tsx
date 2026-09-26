import type { Metadata } from "next"
import AboutClient from "./AboutClient"
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "À propos | Pâtisserie Les Jumeaux Casablanca" },
  description: "Découvrez Pâtisserie Les Jumeaux à Casablanca, son catalogue de pâtisseries, gâteaux, viennoiseries et produits de boulangerie, ainsi que ses coordonnées.",
  openGraph: {
    title: "À propos | Pâtisserie Les Jumeaux Casablanca",
    description:
      "Pâtisserie Les Jumeaux à Casablanca : découvrez les catégories du catalogue et les informations pratiques.",
    type: "website",
    locale: "fr_MA",
    url: siteUrl("/about"),
    siteName: "Pâtisseries Les Jumeaux",
    images: [
      {
        url: siteUrl("/a2.jpg"),
        alt: "Pâtisserie Les Jumeaux à Casablanca",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "À propos | Pâtisserie Les Jumeaux Casablanca",
    description:
      "Découvrez le catalogue et les informations pratiques de Pâtisserie Les Jumeaux à Casablanca.",
    images: [siteUrl("/a2.jpg")],
  },
  alternates: {
    canonical: siteUrl("/about"),
  },
}

export default function AboutPage() {
  return <AboutClient />
}

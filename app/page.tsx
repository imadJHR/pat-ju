import type { Metadata } from "next";
import HomePageClient from "./home-page-client";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Pâtisserie à Casablanca | Les Jumeaux" },
  description: "Pâtisseries, gâteaux, viennoiseries et boulangerie à Casablanca. Parcourez le catalogue Les Jumeaux, consultez les adresses et demandez un gâteau personnalisé.",
  openGraph: {
    title: "Pâtisserie à Casablanca | Les Jumeaux",
    description: "Pâtisseries, gâteaux, viennoiseries et boulangerie à découvrir chez Les Jumeaux à Casablanca.",
    url: siteUrl("/"),
    type: "website",
    siteName: "Pâtisserie Les Jumeaux",
    images: [{ url: siteUrl("/a1.jpg"), alt: "Sélection de pâtisseries Les Jumeaux" }],
  },
};

export default function HomePage() {
  return (
    <>
      <link rel="canonical" href={siteUrl("/")} />
      <HomePageClient />
    </>
  );
}

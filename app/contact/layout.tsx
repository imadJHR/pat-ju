import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Contact et adresses | Pâtisserie Les Jumeaux Casablanca" },
  description: "Retrouvez les coordonnées, les téléphones et les adresses répertoriées de Pâtisserie Les Jumeaux à Casablanca, avec les liens cartographiques disponibles.",
  alternates: { canonical: siteUrl("/contact") },
  openGraph: {
    title: "Contact et adresses | Pâtisserie Les Jumeaux Casablanca",
    description: "Coordonnées et adresses répertoriées de Pâtisserie Les Jumeaux à Casablanca.",
    url: siteUrl("/contact"),
    type: "website",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}

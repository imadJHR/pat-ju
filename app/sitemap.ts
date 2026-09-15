import type { MetadataRoute } from "next";

import { publicProducts, SITE_URL } from "@/lib/public-catalog";

const staticRoutes = [
  { path: "", changeFrequency: "daily" as const, priority: 1 },
  { path: "/products", changeFrequency: "weekly" as const, priority: 0.9 },
  { path: "/demande-gateau-personnalise", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/recrutement", changeFrequency: "monthly" as const, priority: 0.7 },
  { path: "/about", changeFrequency: "monthly" as const, priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly" as const, priority: 0.7 },
  { path: "/blog", changeFrequency: "weekly" as const, priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = staticRoutes.map(route => ({
    url: `${SITE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const productPages = publicProducts.map(product => ({
    url: product.url,
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  return [...pages, ...productPages].sort((a, b) => (b.priority || 0) - (a.priority || 0));
}

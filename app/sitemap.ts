import type { MetadataRoute } from "next";

import { publicProducts } from "@/lib/public-catalog";
import { PRODUCT_CATEGORY_PAGES } from "@/lib/product-categories";
import { blogPosts } from "@/data/blog-posts";
import { siteUrl } from "@/lib/site";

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
    url: siteUrl(route.path || "/"),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const productPages = publicProducts.map(product => ({
    url: product.url,
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  const categoryPages = PRODUCT_CATEGORY_PAGES.map(category => ({
    url: siteUrl(`/products/${category.slug}`),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const blogPages = blogPosts.map(post => ({
    url: siteUrl(`/blog/${post.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...pages, ...categoryPages, ...productPages, ...blogPages].sort((a, b) => (b.priority || 0) - (a.priority || 0));
}

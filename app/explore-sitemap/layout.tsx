import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sitemap Explorer | Next.js",
  description: "Explore and analyze XML sitemaps from any website",
  robots: { index: false, follow: false },
};

export default function SitemapExplorerLayout({ children }: { children: React.ReactNode }) {
  return children;
}

import SitemapExplorer from '@/components/SitemapExplorer';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sitemap Explorer | Next.js',
  description: 'Explore and analyze XML sitemaps from any website',
};

export default function ExploreSitemapPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <SitemapExplorer />
    </div>
  );
}
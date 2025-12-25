'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { parseSitemap } from '@/lib/sitemap-parser';
import UrlList from '@/components/UrlList';
import { SitemapData } from '@/lib/types';

export default function ResultsContent() {
  const searchParams = useSearchParams();
  const sitemapUrl = searchParams.get('url');
  
  const [data, setData] = useState<SitemapData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (sitemapUrl) {
      fetchSitemap(sitemapUrl);
    } else {
      setError('No sitemap URL provided');
      setLoading(false);
    }
  }, [sitemapUrl]);

  const fetchSitemap = async (url: string) => {
    try {
      const result = await parseSitemap(url);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch sitemap');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-8 text-center">Loading sitemap data...</div>;
  if (error) return <div className="p-8 text-center text-red-600">Error: {error}</div>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">
        📊 Sitemap Results for 
        <span className="text-blue-600 ml-2 break-all">{sitemapUrl}</span>
      </h1>
      
      {data && (
        <>
          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <p className="text-lg">
              Found <span className="font-bold">{data.urls.length}</span> URLs
              {data.fetchedAt && (
                <span className="text-gray-600 ml-4">
                  (fetched at {data.fetchedAt.toLocaleString()})
                </span>
              )}
            </p>
          </div>
          
          <UrlList urls={data.urls} />
        </>
      )}
    </div>
  );
}
'use client';

import { useState } from 'react';
import { parseSitemap } from '@/lib/sitemap-parser';
import UrlList from './UrlList';
import { SitemapData } from '@/lib/types';
import { 
  isValidSitemapUrl, 
  normalizeSitemapUrl, 
  calculateStats,
  groupUrlsByPattern 
} from '@/utils/sitemap-utils';
import { set } from 'zod';
import { ca } from 'zod/v4/locales';
import { log } from 'console';

export default function SitemapExplorer() {
  const [url, setUrl] = useState('https://example.com/sitemap.xml');
  const [data, setData] = useState<SitemapData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const exploreSitemap = async () => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      // Validation de l'URL
      if (!url.trim()) {
        throw new Error('Please enter a sitemap URL');
      }

      if (!url.includes('sitemap.xml')) {
        console.warn('URL does not contain sitemap.xml, proceeding anyway...');
      }

      const result = await parseSitemap(url);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };
   if (!isValidSitemapUrl(url)) {
    setError('Invalid sitemap URL');
    setLoading(false);
    return;
   }
 const normalizeUrl = normalizeSitemapUrl(url);
 
 const stats = calculateStats(data?.urls || []);
 console.log('Sitemap Stats:', stats);

 const groupedUrls = groupUrlsByPattern(data?.urls || []);
 console.log('Grouped URLs:', groupedUrls);

 

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <h1 className="text-2xl font-bold mb-4">🔍 Next.js Sitemap Explorer</h1>
        
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/sitemap.xml"
            className="flex-1 p-3 border border-gray-300 rounded-lg"
          />
          <button
            onClick={exploreSitemap}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Exploring...' : 'Explore'}
          </button>
        </div>

        <div className="text-sm text-gray-600 mb-4">
          <p>📝 Try with: https://nextjs.org/sitemap.xml</p>
          <p>⚠️ Make sure the sitemap is publicly accessible</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg mb-4">
            <p className="font-bold">Error:</p>
            <p>{error}</p>
          </div>
        )}
      </div>

      {data && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="mb-6">
            <h2 className="text-xl font-bold mb-2">📊 Sitemap Analysis</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Total URLs</p>
                <p className="text-3xl font-bold">{data.total}</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Sitemap URL</p>
                <p className="text-sm truncate">{data.url}</p>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Fetched At</p>
                <p className="text-sm">{data.fetchedAt.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <UrlList urls={data.urls} />
        </div>
      )}
    </div>
  );
}
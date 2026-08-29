import axios from 'axios';
import { parseStringPromise } from 'xml2js';
import { SitemapUrl, SitemapData } from './types';

export async function parseSitemap(sitemapUrl: string): Promise<SitemapData> {
  try {
    console.log(`Fetching sitemap from: ${sitemapUrl}`);
    const response = await axios.get(sitemapUrl, {
      timeout: 10000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; Next.js Sitemap Explorer/1.0)'
      }
    });

    const parsed = await parseStringPromise(response.data);
    
    let urls: SitemapUrl[] = [];

    // Vérifier si c'est un sitemap index
    if (parsed.sitemapindex && parsed.sitemapindex.sitemap) {
      console.log('Sitemap index detected, fetching individual sitemaps...');
      const sitemaps = parsed.sitemapindex.sitemap.map((s: { loc?: string[] }) => s.loc?.[0] ?? "");
      
      // Limiter à 5 sous-sitemaps pour éviter les abus
      const limitedSitemaps = sitemaps.slice(0, 5);
      
      for (const sitemapUrl of limitedSitemaps) {
        try {
          const subSitemap = await parseSitemap(sitemapUrl);
          urls = [...urls, ...subSitemap.urls];
        } catch (error) {
          console.error(`Error fetching sub-sitemap ${sitemapUrl}:`, error);
        }
      }
    } 
    // Vérifier si c'est un sitemap normal
    else if (parsed.urlset && parsed.urlset.url) {
      urls = parsed.urlset.url.map((entry: { loc?: string[]; lastmod?: string[]; changefreq?: string[]; priority?: string[] }) => ({
        loc: entry.loc?.[0] || '',
        lastmod: entry.lastmod?.[0],
        changefreq: entry.changefreq?.[0],
        priority: entry.priority?.[0] ? parseFloat(entry.priority[0]) : undefined
      }));
    }

    return {
      url: sitemapUrl,
      urls: urls.filter(u => u.loc), // Filtrer les URLs vides
      total: urls.length,
      fetchedAt: new Date()
    };

  } catch (error) {
    console.error('Error parsing sitemap:', error);
    throw new Error(`Failed to parse sitemap: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}
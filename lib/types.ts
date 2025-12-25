export interface SitemapUrl {
  loc: string;
  lastmod?: string;
  changefreq?: string;
  priority?: number;
}

export interface SitemapData {
  url: string;
  urls: SitemapUrl[];
  total: number;
  fetchedAt: Date;
}
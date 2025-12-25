import { SitemapUrl } from '@/lib/types';

/**
 * Valide une URL de sitemap
 */
export function isValidSitemapUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === 'http:' || 
      parsed.protocol === 'https:'
    ) && (
      parsed.pathname.endsWith('.xml') || 
      parsed.pathname.includes('sitemap')
    );
  } catch {
    return false;
  }
}

/**
 * Normalise l'URL du sitemap
 */
export function normalizeSitemapUrl(url: string): string {
  let normalized = url.trim();
  
  // Si l'URL ne contient pas de protocole, ajouter https://
  if (!normalized.startsWith('http')) {
    normalized = 'https://' + normalized;
  }
  
  // Si l'URL ne se termine pas par sitemap.xml, essayer de la deviner
  if (!normalized.includes('sitemap')) {
    const parsed = new URL(normalized);
    parsed.pathname = parsed.pathname.replace(/\/$/, '') + '/sitemap.xml';
    normalized = parsed.toString();
  }
  
  return normalized;
}

/**
 * Extrait le domaine d'une URL
 */
export function extractDomain(url: string): string {
  try {
    const parsed = new URL(url);
    return parsed.hostname;
  } catch {
    return url;
  }
}

/**
 * Trie les URLs par priorité (descendante)
 */
export function sortByPriority(urls: SitemapUrl[]): SitemapUrl[] {
  return [...urls].sort((a, b) => {
    const priorityA = a.priority || 0;
    const priorityB = b.priority || 0;
    return priorityB - priorityA;
  });
}

/**
 * Trie les URLs par date de modification (plus récent d'abord)
 */
export function sortByLastMod(urls: SitemapUrl[]): SitemapUrl[] {
  return [...urls].sort((a, b) => {
    const dateA = a.lastmod ? new Date(a.lastmod).getTime() : 0;
    const dateB = b.lastmod ? new Date(b.lastmod).getTime() : 0;
    return dateB - dateA;
  });
}

/**
 * Groupe les URLs par domaine ou chemin
 */
export function groupUrlsByPattern(urls: SitemapUrl[]): Record<string, SitemapUrl[]> {
  const groups: Record<string, SitemapUrl[]> = {};
  
  urls.forEach(url => {
    try {
      const parsed = new URL(url.loc);
      const domain = parsed.hostname;
      const firstPath = parsed.pathname.split('/')[1] || 'root';
      const key = `${domain}/${firstPath}`;
      
      if (!groups[key]) {
        groups[key] = [];
      }
      groups[key].push(url);
    } catch {
      // Si l'URL ne peut pas être parsée, la mettre dans un groupe "other"
      if (!groups.other) {
        groups.other = [];
      }
      groups.other.push(url);
    }
  });
  
  return groups;
}

/**
 * Analyse les fréquences de changement
 */
export function analyzeChangeFrequencies(urls: SitemapUrl[]): Record<string, number> {
  const frequencies: Record<string, number> = {};
  
  urls.forEach(url => {
    const freq = url.changefreq || 'not-specified';
    frequencies[freq] = (frequencies[freq] || 0) + 1;
  });
  
  return frequencies;
}

/**
 * Calcule les statistiques du sitemap
 */
export interface SitemapStats {
  totalUrls: number;
  uniqueDomains: Set<string>;
  avgPriority: number;
  hasDates: number;
  changeFrequencies: Record<string, number>;
  oldestDate?: Date;
  newestDate?: Date;
}

export function calculateStats(urls: SitemapUrl[]): SitemapStats {
  const domains = new Set<string>();
  let totalPriority = 0;
  let priorityCount = 0;
  let hasDates = 0;
  let oldestDate: Date | undefined;
  let newestDate: Date | undefined;
  
  urls.forEach(url => {
    // Domaines uniques
    try {
      const domain = extractDomain(url.loc);
      domains.add(domain);
    } catch {}
    
    // Priorité moyenne
    if (url.priority !== undefined) {
      totalPriority += url.priority;
      priorityCount++;
    }
    
    // Dates
    if (url.lastmod) {
      hasDates++;
      const date = new Date(url.lastmod);
      
      if (!oldestDate || date < oldestDate) {
        oldestDate = date;
      }
      
      if (!newestDate || date > newestDate) {
        newestDate = date;
      }
    }
  });
  
  return {
    totalUrls: urls.length,
    uniqueDomains: domains,
    avgPriority: priorityCount > 0 ? totalPriority / priorityCount : 0,
    hasDates,
    changeFrequencies: analyzeChangeFrequencies(urls),
    oldestDate,
    newestDate
  };
}

/**
 * Génère un sitemap.xml à partir d'URLs
 */
export function generateSitemapXml(urls: SitemapUrl[]): string {
  const xmlHeader = '<?xml version="1.0" encoding="UTF-8"?>';
  const urlsetStart = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
  const urlsetEnd = '</urlset>';
  
  const urlEntries = urls.map(url => {
    const lines = [`  <url>`];
    lines.push(`    <loc>${escapeXml(url.loc)}</loc>`);
    
    if (url.lastmod) {
      lines.push(`    <lastmod>${url.lastmod}</lastmod>`);
    }
    
    if (url.changefreq) {
      lines.push(`    <changefreq>${url.changefreq}</changefreq>`);
    }
    
    if (url.priority !== undefined) {
      lines.push(`    <priority>${url.priority.toFixed(1)}</priority>`);
    }
    
    lines.push(`  </url>`);
    return lines.join('\n');
  });
  
  return [
    xmlHeader,
    urlsetStart,
    ...urlEntries,
    urlsetEnd
  ].join('\n');
}

/**
 * Échape les caractères XML
 */
function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Télécharge un fichier
 */
export function downloadFile(content: string, filename: string, type: string = 'text/xml') {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Vérifie si une URL est valide pour un sitemap
 */
export function isSitemapUrl(url: string): boolean {
  const sitemapPatterns = [
    /sitemap/i,
    /sitemap\.xml/i,
    /sitemap_index\.xml/i,
    /sitemap-index\.xml/i,
    /sitemap\.txt/i,
    /sitemap\.xml\.gz/i
  ];
  
  return sitemapPatterns.some(pattern => pattern.test(url));
}
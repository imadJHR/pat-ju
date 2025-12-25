import { MetadataRoute } from 'next';

// URL de base de ton site
const baseUrl =  'https://www.lesjumeaux.ma/';

// URLs statiques de ton site
const staticRoutes = [
  '',
  '/about',
  '/contact',
  '/products',
  '/blog',
  '/api',
  '/checkout',
  '/demande-gateau',
  '/explore-sitemap' // La page d'exploration de sitemap que tu viens de créer
];

// Pour les routes dynamiques (si tu en as)
async function getDynamicRoutes(): Promise<string[]> {
  try {
    // Exemple: Récupérer les articles de blog depuis une API ou base de données
    // const posts = await fetch('https://api.tonsite.com/posts').then(res => res.json());
    // return posts.map((post: any) => `/blog/${post.slug}`);
    return [];
  } catch (error) {
    console.error('Error fetching dynamic routes:', error);
    return [];
  }
}

// Configuration par défaut
const defaultConfig = {
  changeFrequency: 'weekly' as const,
  priority: 0.7,
};

// Routes spéciales avec configuration différente
const specialRoutes: Record<string, { changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly', priority: number }> = {
  '': { changeFrequency: 'daily', priority: 1.0 },
  '/products': { changeFrequency: 'weekly', priority: 0.9 },
  '/blog': { changeFrequency: 'daily', priority: 0.8 },
  '/checkout': { changeFrequency: 'monthly', priority: 0.5 },
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const dynamicRoutes = await getDynamicRoutes();
  const allRoutes = [...staticRoutes, ...dynamicRoutes];
  
  const sitemapEntries: MetadataRoute.Sitemap = allRoutes.map(route => {
    const url = `${baseUrl}${route === '' ? '' : route}`;
    const config = specialRoutes[route] || defaultConfig;
    
    // Pour les articles de blog dynamiques, utiliser la date de publication
    let lastModified: Date | undefined;
    if (route.startsWith('/blog/')) {
      // Ici tu pourrais récupérer la date depuis tes données
      // lastModified = new Date(post.publishedAt);
      lastModified = new Date();
    }
    
    return {
      url,
      lastModified: lastModified || new Date(),
      changeFrequency: config.changeFrequency,
      priority: config.priority,
    };
  });

  // Ajouter d'autres entrées si nécessaire
  sitemapEntries.push(
    // Exemple: pages d'API spécifiques
    {
      url: `${baseUrl}/api/sitemap`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    // Exemple: page de politique de confidentialité
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date('2024-01-01'),
      changeFrequency: 'yearly',
      priority: 0.1,
    }
  );

  // Trier par priorité (la plus haute d'abord)
  return sitemapEntries.sort((a, b) => (b.priority || 0) - (a.priority || 0));
}

// Alternative: Version plus simple si tu n'as pas de données dynamiques
/*
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://ton-site.com',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: 'https://ton-site.com/about',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://ton-site.com/blog',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: 'https://ton-site.com/products',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: 'https://ton-site.com/contact',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: 'https://ton-site.com/explore-sitemap',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ];
}
*/
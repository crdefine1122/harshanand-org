import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://harshanand.org';
  const routes = [
    '',
    '/about',
    '/farmers',
    '/aland',
    '/events',
    '/articles',
    '/initiatives',
    '/public-work',
    '/public-life',
    '/journey',
    '/family',
    '/vision',
    '/faq',
    '/contact',
    '/membership',
    '/login',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: (route === '' || route === '/events' || route === '/articles' ? 'daily' : 'weekly') as 'daily' | 'weekly',
    priority: route === '' ? 1.0 : route === '/farmers' || route === '/about' || route === '/aland' ? 0.9 : 0.8,
  }));
}


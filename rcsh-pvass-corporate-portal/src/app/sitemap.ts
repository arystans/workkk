import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { SERVICES_DATA } from '@/data/services';
import { BRANCHES_DATA } from '@/data/branches';
import { NEWS_DATA } from '@/data/news';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://centrspas.kz';

  const staticPaths = [
    '',
    '/about',
    '/services',
    '/industries',
    '/wild-well-control',
    '/clients-partners',
    '/branches',
    '/news',
    '/media',
    '/contacts',
  ];

  const dynamicPaths = [
    ...SERVICES_DATA.map((s) => `/services/${s.slug}`),
    ...BRANCHES_DATA.map((b) => `/branches/${b.slug}`),
    ...NEWS_DATA.map((n) => `/news/${n.slug}`),
  ];

  const allPaths = [...staticPaths, ...dynamicPaths];
  const entries: MetadataRoute.Sitemap = [];

  for (const path of allPaths) {
    for (const locale of routing.locales) {
      const languages: Record<string, string> = {};
      for (const l of routing.locales) {
        languages[l] = `${baseUrl}/${l}${path}`;
      }

      entries.push({
        url: `${baseUrl}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: path === '' || path === '/news' ? 'weekly' : 'monthly',
        priority: path === '' ? 1.0 : path.startsWith('/services') ? 0.9 : 0.8,
        alternates: { languages },
      });
    }
  }

  return entries;
}

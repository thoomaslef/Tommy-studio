import type { MetadataRoute } from 'next';
import { GAMES } from '@/lib/games';

const SITE = 'https://www.tommy-studio.pro';
const UPDATED = new Date('2026-12-22');

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, MetadataRoute.Sitemap[number]['changeFrequency'], number][] = [
    ['/', 'weekly', 1.0],
    ...GAMES.map((g): [string, 'weekly', number] => [`/jeux/${g.slug}`, 'weekly', 0.9]),
    ['/liens', 'monthly', 0.4],
    ['/mentions-legales', 'yearly', 0.3],
    ['/politique-de-confidentialite', 'yearly', 0.3],
  ];
  return pages.map(([path, changeFrequency, priority]) => ({ url: `${SITE}${path}`, lastModified: UPDATED, changeFrequency, priority }));
}

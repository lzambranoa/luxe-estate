import type { MetadataRoute } from 'next';
import { getAllPropertySlugs } from '@/lib/properties';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
  'http://localhost:3000';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const properties = await getAllPropertySlugs();

  const propertyEntries: MetadataRoute.Sitemap = properties.map((item) => ({
    url: `${SITE_URL}/properties/${item.slug}`,
    lastModified: new Date(item.updatedAt),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    ...propertyEntries,
  ];
}
